import { useObservedMapViewState } from '@mapconductor/js-sdk-vue/internal';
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
 * `reactive()` (a deep proxy would wrap the map controller it holds).
 * `state.cameraPosition`, `state.mapDesignType` and `state.uiSettings` are
 * reactive reads all the same: a template that reads one follows the map.
 */
export function useLeafletMapViewState(params: LeafletMapViewStateParams = {}): LeafletMapViewStateInterface {
  return useObservedMapViewState(new LeafletMapViewState(params));
}
