<template>
  <v-main class="full-height">
    <v-app-bar
        flat
        fixed
        align="center"
        height="60px"
    >
      <v-col cols="4" class="text-left pl-0">
        <v-btn icon @click="$router.back()" class=" justify-start">
          <v-icon color="lighten-1">mdi-arrow-left</v-icon>
        </v-btn>
      </v-col>
      <v-col cols="4">
        <div class="pa-auto">
          消息列表
        </div>
      </v-col>
      <v-col cols="4" class="text-right pr-0">
      </v-col>
    </v-app-bar>
    <v-container class="mt-15">
      <v-row justify="center" class="mt-5">

      </v-row>
    </v-container>
  </v-main>
</template>

<script>
export default {
  name: "Messages"
}
</script>

<style scoped>

</style>
