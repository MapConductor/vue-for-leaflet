# @mapconductor/vue-for-leaflet

Leaflet provider for the MapConductor Vue SDK. The map logic is
`@mapconductor/js-for-leaflet`; this package adds `<LeafletMapView>` and
`useLeafletMapViewState()`.

```vue
<script setup lang="ts">
import { createGeoPoint, createMapCameraPosition } from '@mapconductor/js-sdk-core';
import { Marker } from '@mapconductor/js-sdk-vue';
import { LeafletDesign, LeafletMapView, useLeafletMapViewState } from '@mapconductor/vue-for-leaflet';
import '@mapconductor/vue-for-leaflet/style.css';

const tokyo = createGeoPoint({ latitude: 35.681, longitude: 139.767 });
const state = useLeafletMapViewState({
  mapDesignType: LeafletDesign.OpenStreetMap,
  cameraPosition: createMapCameraPosition({ position: tokyo, zoom: 12 }),
});
</script>

<template>
  <LeafletMapView :state="state" style="height: 400px">
    <Marker :position="tokyo" />
  </LeafletMapView>
</template>
```

Same props as react-for-leaflet's `LeafletMapView`, except: `class` / `style`
go on the outer element (no `className` / `containerStyle`; React puts
`className` on the inner, tilted map plane), callbacks can be written as
`@map-click`, `@camera-move-end`, ..., and the children are the default slot.
A full example is in `../examples/basic` (`?provider=leaflet`).
