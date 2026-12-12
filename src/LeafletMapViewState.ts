import {
  LeafletMapViewState,
  type LeafletMapViewStateInterface,
  type LeafletMapViewStateParams,
} from '@mapconductor/js-for-leaflet';

/**
 * Creates the view state for a `<LeafletMapView>`. The Vue counterpart of
 * react-for-leaflet's `useLeafletMapViewState`: call it once in `setup()`.
 *
 * The state is a plain object on purpose. Keep it out of `ref()` /
 * `reactive()` (a deep proxy would wrap the map controller it holds); to
 * follow the camera, use `@camera-move-end` or read `state.cameraPosition`
 * in a handler.
 */
export function useLeafletMapViewState(params: LeafletMapViewStateParams = {}): LeafletMapViewStateInterface {
  return new LeafletMapViewState(params);
}
