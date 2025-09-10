<script setup lang="ts">
import { getV1ItemsQuery } from './lib/api/@pinia/colada.gen';

const query = useQuery({
  ...getV1ItemsQuery({}),
});
</script>


<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtWelcome />
  </div>
</template>
