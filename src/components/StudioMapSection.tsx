import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  Car,
  Clock,
  Footprints,
  MapPin,
  Navigation,
  Route as RouteIcon,
  TrainFront,
  X,
} from 'lucide-react';
import { useBrandConfig } from '../context/BrandConfigContext';

type TravelModeOption = 'DRIVING' | 'WALKING' | 'TRANSIT';

interface StudioCoordinates {
  lat: number;
  lng: number;
  districtLabel: string;
}

interface RouteSummary {
  distanceKm: string;
  durationMins: number;
  originName: string;
  mode: TravelModeOption;
}

// Resolve illustrative district center coordinates from the active preset's city
function resolveStudioCoordinates(cityLabel: string, address: string): StudioCoordinates {
  const combined = `${cityLabel} ${address}`.toLowerCase();
  if (combined.includes('jaipur')) {
    return { lat: 26.9124, lng: 75.7873, districtLabel: 'C-Scheme, Jaipur' };
  }
  if (combined.includes('bengaluru') || combined.includes('bangalore')) {
    return { lat: 12.9784, lng: 77.6408, districtLabel: 'Indiranagar, Bengaluru' };
  }
  return { lat: 19.0644, lng: 72.8362, districtLabel: 'Linking Road, Bandra West, Mumbai' };
}

function isQuotaError(err: unknown): boolean {
  const text = err instanceof Error ? err.message : String(err);
  return (
    text.includes('RESOURCE_EXHAUSTED') ||
    text.includes('OVER_QUERY_LIMIT') ||
    text.includes('QuotaExceeded') ||
    text.includes('429')
  );
}

interface OriginAutocompleteProps {
  onSelectOrigin: (place: { name: string; location: google.maps.LatLngLiteral }) => void;
  studioCenter: google.maps.LatLngLiteral;
}

/**
 * Imperatively mounts the modern Places API (New) PlaceAutocompleteElement
 * per Google Maps Platform React Web Component guidelines (no legacy Autocomplete).
 */
function OriginPlaceAutocomplete({ onSelectOrigin, studioCenter }: OriginAutocompleteProps) {
  const placesLib = useMapsLibrary('places');
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!placesLib || !containerRef.current) return;

    const host = containerRef.current;
    host.innerHTML = '';

    // Programmatically instantiate the modern PlaceAutocompleteElement
    // Docs: https://developers.google.com/maps/documentation/javascript/place-autocomplete-new?utm_campaign=gmp_mcp_codeassist_v1_aistudio
    const autocompleteEl = new placesLib.PlaceAutocompleteElement({
      locationBias: {
        north: studioCenter.lat + 0.35,
        south: studioCenter.lat - 0.35,
        east: studioCenter.lng + 0.35,
        west: studioCenter.lng - 0.35,
      },
      includedRegionCodes: ['in'],
    });

    autocompleteEl.setAttribute('placeholder', 'Enter your starting address or landmark...');
    autocompleteEl.style.width = '100%';
    autocompleteEl.style.display = 'block';
    host.appendChild(autocompleteEl);

    const handleSelect = (event: Event) => {
      const selectEvent = event as unknown as {
        placePrediction?: {
          toPlace: () => google.maps.places.Place;
        };
      };
      const place = selectEvent.placePrediction?.toPlace();
      if (!place) return;

      setErrorMsg(null);
      void place
        .fetchFields({
          fields: ['location', 'displayName', 'formattedAddress'],
        })
        .then(() => {
          if (!place.location) {
            setErrorMsg('Could not resolve coordinates for that selection.');
            return;
          }
          onSelectOrigin({
            name: place.displayName || place.formattedAddress || 'Selected Origin',
            location: {
              lat: place.location.lat(),
              lng: place.location.lng(),
            },
          });
        })
        .catch((err: unknown) => {
          if (isQuotaError(err)) {
            window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          }
          setErrorMsg('Unable to look up that place right now. Please try another address.');
        });
    };

    autocompleteEl.addEventListener('gmp-select', handleSelect);

    return () => {
      autocompleteEl.removeEventListener('gmp-select', handleSelect);
      host.innerHTML = '';
    };
  }, [placesLib, onSelectOrigin, studioCenter.lat, studioCenter.lng]);

  return (
    <div>
      <div
        ref={containerRef}
        className="min-h-[46px] w-full overflow-hidden border border-[var(--studio-champagne)]/75 bg-[var(--studio-white)]"
      />
      {errorMsg && <p className="mt-2 text-xs text-[#9A3412]">{errorMsg}</p>}
    </div>
  );
}

interface StudioMapCanvasProps {
  studioCenter: StudioCoordinates;
  studioName: string;
  studioAddress: string;
  studioHours: string;
  origin: { name: string; location: google.maps.LatLngLiteral } | null;
  travelMode: TravelModeOption;
  onRouteComputed: (summary: RouteSummary | null, error: string | null, loading: boolean) => void;
}

function StudioMapCanvas({
  studioCenter,
  studioName,
  studioAddress,
  studioHours,
  origin,
  travelMode,
  onRouteComputed,
}: StudioMapCanvasProps) {
  const map = useMap();
  const routesLib = useMapsLibrary('routes');
  const [studioMarkerRef, studioMarker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const polylinesRef = useRef<google.maps.Polyline[]>([]);

  // Recenter smoothly when switching presets in Studio Editor (and no active route)
  useEffect(() => {
    if (!map || origin) return;
    map.panTo({ lat: studioCenter.lat, lng: studioCenter.lng });
    map.setZoom(15);
  }, [map, studioCenter.lat, studioCenter.lng, origin]);

  // Compute and render route using modern Routes API JS SDK wrapper (Route.computeRoutes)
  // Docs: https://developers.google.com/maps/documentation/javascript/routes?utm_campaign=gmp_mcp_codeassist_v1_aistudio
  useEffect(() => {
    polylinesRef.current.forEach((p) => p.setMap(null));
    polylinesRef.current = [];

    if (!origin) {
      onRouteComputed(null, null, false);
      return;
    }
    if (!map || !routesLib) return;

    let cancelled = false;
    onRouteComputed(null, null, true);

    const request = {
      origin: origin.location,
      destination: { lat: studioCenter.lat, lng: studioCenter.lng },
      travelMode,
      fields: ['path', 'distanceMeters', 'durationMillis', 'viewport'],
    };

    const routeApi = routesLib.Route as unknown as {
      computeRoutes: (req: typeof request) => Promise<{
        routes?: {
          distanceMeters?: number;
          durationMillis?: number;
          viewport?: google.maps.LatLngBounds;
          createPolylines: () => google.maps.Polyline[];
        }[];
      }>;
    };

    routeApi
      .computeRoutes(request)
      .then((response) => {
        if (cancelled) return;
        const primaryRoute = response?.routes?.[0];
        if (!primaryRoute) {
          onRouteComputed(
            null,
            'No route was found for that travel mode. Try switching to Driving or another origin.',
            false
          );
          return;
        }

        const newPolylines = primaryRoute.createPolylines();
        newPolylines.forEach((polyline) => {
          polyline.setOptions({
            strokeColor: '#241C19',
            strokeOpacity: 0.9,
            strokeWeight: 5,
          });
          polyline.setMap(map);
        });
        polylinesRef.current = newPolylines;

        if (primaryRoute.viewport) {
          map.fitBounds(primaryRoute.viewport, 48);
        }

        const km = ((primaryRoute.distanceMeters ?? 0) / 1000).toFixed(1);
        const mins = Math.max(1, Math.round((primaryRoute.durationMillis ?? 0) / 60000));

        onRouteComputed(
          {
            distanceKm: km,
            durationMins: mins,
            originName: origin.name,
            mode: travelMode,
          },
          null,
          false
        );
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        onRouteComputed(
          null,
          'Unable to compute directions right now. Please try another mode or open in Google Maps.',
          false
        );
      });

    return () => {
      cancelled = true;
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
    };
  }, [map, routesLib, origin, studioCenter.lat, studioCenter.lng, travelMode, onRouteComputed]);

  return (
    <>
      <AdvancedMarker
        ref={studioMarkerRef}
        position={{ lat: studioCenter.lat, lng: studioCenter.lng }}
        title={studioName}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin background="#241C19" borderColor="#AD8B62" glyphColor="#F7F3ED" scale={1.15} />
      </AdvancedMarker>

      {infoOpen && studioMarker && (
        <InfoWindow anchor={studioMarker} onCloseClick={() => setInfoOpen(false)}>
          <div className="max-w-[230px] p-1 font-sans-ui text-[#241C19]">
            <p className="font-editorial text-lg font-medium leading-tight">{studioName}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#241C19]/75">{studioAddress}</p>
            <p className="mt-1.5 text-[11px] font-medium text-[#AD8B62]">{studioHours}</p>
          </div>
        </InfoWindow>
      )}

      {origin && (
        <AdvancedMarker position={origin.location} title={origin.name}>
          <Pin background="#AD8B62" borderColor="#241C19" glyphColor="#FFFFFF" scale={1.0} />
        </AdvancedMarker>
      )}
    </>
  );
}

export function StudioMapSection() {
  const { config } = useBrandConfig();
  const [mapsApiKey, setMapsApiKey] = useState<string>(
    () => import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''
  );
  const [keyResolved, setKeyResolved] = useState<boolean>(
    Boolean(import.meta.env.VITE_GOOGLE_MAPS_API_KEY)
  );
  const [origin, setOrigin] = useState<{ name: string; location: google.maps.LatLngLiteral } | null>(
    null
  );
  const [travelMode, setTravelMode] = useState<TravelModeOption>('DRIVING');
  const [routeSummary, setRouteSummary] = useState<RouteSummary | null>(null);
  const [routeError, setRouteError] = useState<string | null>(null);
  const [routeLoading, setRouteLoading] = useState(false);

  const studioCenter = useMemo(
    () => resolveStudioCoordinates(config.contact.cityLabel, config.contact.address),
    [config.contact.cityLabel, config.contact.address]
  );

  // Fallback fetch to server /api/maps-key if VITE_GOOGLE_MAPS_API_KEY was injected as GOOGLE_MAPS_API_KEY
  useEffect(() => {
    if (mapsApiKey) {
      setKeyResolved(true);
      return;
    }
    let active = true;
    fetch('/api/maps-key')
      .then((res) => (res.ok ? res.json() : { apiKey: '' }))
      .then((data: { apiKey?: string }) => {
        if (!active) return;
        if (data?.apiKey) setMapsApiKey(data.apiKey);
        setKeyResolved(true);
      })
      .catch(() => {
        if (active) setKeyResolved(true);
      });
    return () => {
      active = false;
    };
  }, [mapsApiKey]);

  const handleRouteComputed = useCallback(
    (summary: RouteSummary | null, error: string | null, loading: boolean) => {
      setRouteSummary(summary);
      setRouteError(error);
      setRouteLoading(loading);
    },
    []
  );

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setRouteError('Browser geolocation is unavailable on this device.');
      return;
    }
    setRouteError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setOrigin({
          name: 'Your Current Location',
          location: { lat: pos.coords.latitude, lng: pos.coords.longitude },
        });
      },
      () => {
        setRouteError(
          'Location permission was declined. Please search your starting address above instead.'
        );
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  };

  const externalDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${studioCenter.lat},${studioCenter.lng}`;

  return (
    <section
      id="location"
      className="border-t border-[var(--studio-champagne)]/45 bg-[var(--studio-white)] py-24 md:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[var(--studio-gold)]">
              Find the Sanctuary
            </p>
            <h2 className="font-editorial text-balance mt-4 text-[clamp(2.25rem,4.3vw,3.65rem)] font-light leading-[1.05] text-[var(--studio-espresso)]">
              Directions &amp; Studio Map
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed tracking-[0.08em] text-[var(--studio-espresso)]/62 lg:text-right">
            Plan your visit with live route duration and directions to {studioCenter.districtLabel}.
            Replace with your verified storefront location before publishing.
          </p>
        </div>

        {mapsApiKey ? (
          <APIProvider
            apiKey={mapsApiKey}
            language="en"
            region="IN"
            libraries={['places', 'routes', 'marker']}
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
              {/* Left Route Planner & Studio Info Panel */}
              <div className="flex flex-col justify-between border border-[var(--studio-champagne)]/55 bg-[var(--studio-ivory)] p-7 lg:col-span-4">
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--studio-gold)]">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{config.contact.cityLabel}</span>
                    </div>
                    <h3 className="font-editorial mt-2 text-2xl text-[var(--studio-espresso)]">
                      {config.brandName}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--studio-espresso)]/75">
                      {config.contact.address}
                    </p>
                    <p className="mt-2 inline-flex items-center gap-2 text-xs text-[var(--studio-espresso)]/65">
                      <Clock className="h-3.5 w-3.5 text-[var(--studio-gold)]" />
                      <span>{config.contact.openingHours}</span>
                    </p>
                  </div>

                  <div className="border-t border-[var(--studio-champagne)]/45 pt-6">
                    <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--studio-espresso)]/75">
                      Plan Your Route
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--studio-espresso)]/60">
                      Search your pickup point or use your current location to calculate live travel
                      time.
                    </p>

                    <div className="mt-4 space-y-3">
                      <OriginPlaceAutocomplete
                        onSelectOrigin={setOrigin}
                        studioCenter={{ lat: studioCenter.lat, lng: studioCenter.lng }}
                      />

                      <button
                        type="button"
                        data-cursor="button"
                        onClick={handleUseCurrentLocation}
                        className="inline-flex w-full items-center justify-center gap-2 border border-[var(--studio-espresso)]/25 bg-[var(--studio-white)] px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--studio-espresso)] transition-colors hover:border-[var(--studio-espresso)]"
                      >
                        <Navigation className="h-3.5 w-3.5 text-[var(--studio-gold)]" />
                        <span>Use My Current Location</span>
                      </button>
                    </div>

                    {/* Travel Mode Selector */}
                    <div className="mt-5">
                      <span className="block text-[10px] font-medium tracking-[0.2em] uppercase text-[var(--studio-espresso)]/60">
                        Travel Mode
                      </span>
                      <div className="mt-2 grid grid-cols-3 gap-2">
                        {(
                          [
                            { id: 'DRIVING', label: 'Drive', Icon: Car },
                            { id: 'TRANSIT', label: 'Transit', Icon: TrainFront },
                            { id: 'WALKING', label: 'Walk', Icon: Footprints },
                          ] as const
                        ).map(({ id, label, Icon }) => {
                          const active = travelMode === id;
                          return (
                            <button
                              key={id}
                              type="button"
                              onClick={() => setTravelMode(id)}
                              className={`inline-flex items-center justify-center gap-1.5 border py-2 text-[11px] font-medium tracking-[0.12em] uppercase transition-colors ${
                                active
                                  ? 'border-[var(--studio-espresso)] bg-[var(--studio-espresso)] text-[var(--studio-ivory)]'
                                  : 'border-[var(--studio-champagne)]/70 bg-[var(--studio-white)] text-[var(--studio-espresso)]/75 hover:border-[var(--studio-gold)]'
                              }`}
                            >
                              <Icon className="h-3.5 w-3.5" />
                              <span>{label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Live Route Summary */}
                    {routeLoading && (
                      <p className="mt-4 text-xs tracking-[0.12em] uppercase text-[var(--studio-gold)]">
                        Calculating best route...
                      </p>
                    )}

                    {routeError && (
                      <p role="alert" className="mt-4 text-xs leading-relaxed text-[#9A3412]">
                        {routeError}
                      </p>
                    )}

                    {routeSummary && (
                      <div className="mt-5 border border-[var(--studio-champagne)]/70 bg-[var(--studio-white)] p-4">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] uppercase text-[var(--studio-gold)]">
                            <RouteIcon className="h-3.5 w-3.5" />
                            <span>Live Route Estimate</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setOrigin(null)}
                            aria-label="Clear route"
                            className="text-[var(--studio-espresso)]/50 hover:text-[var(--studio-espresso)]"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <p className="mt-2 truncate text-xs text-[var(--studio-espresso)]/70">
                          From: {routeSummary.originName}
                        </p>
                        <div className="mt-3 flex items-baseline gap-5">
                          <div>
                            <span className="font-editorial tabular-nums text-3xl text-[var(--studio-espresso)]">
                              {routeSummary.durationMins} min
                            </span>
                            <span className="ml-1.5 text-xs text-[var(--studio-espresso)]/60">
                              est.
                            </span>
                          </div>
                          <span aria-hidden="true" className="text-[var(--studio-champagne)]">
                            ·
                          </span>
                          <span className="tabular-nums text-sm font-medium text-[var(--studio-espresso)]">
                            {routeSummary.distanceKm} km
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 border-t border-[var(--studio-champagne)]/45 pt-5">
                  <a
                    href={externalDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="button"
                    className="inline-flex w-full items-center justify-center gap-2 bg-[var(--studio-espresso)] px-5 py-3.5 text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--studio-ivory)] transition-colors hover:bg-[var(--studio-gold)] hover:text-[var(--studio-white)]"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    <span>Open in Google Maps</span>
                  </a>
                </div>
              </div>

              {/* Right Interactive Google Map Container (Explicit Height per CF2) */}
              <div className="relative h-[460px] w-full overflow-hidden border border-[var(--studio-champagne)]/55 bg-[var(--studio-nude)]/40 lg:col-span-8 lg:h-[560px]">
                <GoogleMap
                  mapId="DEMO_MAP_ID"
                  defaultCenter={{ lat: studioCenter.lat, lng: studioCenter.lng }}
                  defaultZoom={15}
                  gestureHandling="cooperative"
                  streetViewControl={false}
                  mapTypeControl={false}
                  internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                  style={{ width: '100%', height: '100%' }}
                >
                  <StudioMapCanvas
                    studioCenter={studioCenter}
                    studioName={config.brandName}
                    studioAddress={config.contact.address}
                    studioHours={config.contact.openingHours}
                    origin={origin}
                    travelMode={travelMode}
                    onRouteComputed={handleRouteComputed}
                  />
                </GoogleMap>
              </div>
            </div>
          </APIProvider>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between border border-[var(--studio-champagne)]/55 bg-[var(--studio-ivory)] p-7 lg:col-span-4">
              <div>
                <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--studio-gold)]">
                  {config.contact.cityLabel}
                </p>
                <h3 className="font-editorial mt-2 text-2xl text-[var(--studio-espresso)]">
                  {config.brandName}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--studio-espresso)]/75">
                  {config.contact.address}
                </p>
                <p className="mt-3 text-xs text-[var(--studio-espresso)]/65">
                  {config.contact.openingHours}
                </p>
              </div>
              <a
                href={externalDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 bg-[var(--studio-espresso)] px-5 py-3.5 text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--studio-ivory)]"
              >
                <Navigation className="h-3.5 w-3.5" />
                <span>Open in Google Maps</span>
              </a>
            </div>

            <div className="flex h-[460px] flex-col items-center justify-center border border-[var(--studio-champagne)]/55 bg-[var(--studio-nude)]/35 p-8 text-center lg:col-span-8 lg:h-[520px]">
              <MapPin className="h-7 w-7 text-[var(--studio-gold)]" strokeWidth={1.4} />
              <p className="font-editorial mt-3 text-2xl text-[var(--studio-espresso)]">
                {config.brandName}
              </p>
              <p className="mt-2 max-w-sm text-sm text-[var(--studio-espresso)]/70">
                {config.contact.address}
              </p>
              <p className="mt-4 text-xs tracking-[0.12em] uppercase text-[var(--studio-espresso)]/55">
                {keyResolved
                  ? 'Interactive map loads once Google Maps API key is active in the environment.'
                  : 'Initializing Google Maps Platform...'}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
