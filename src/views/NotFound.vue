<template>
  <v-main>
    <v-container>
      <v-row justify="center">
        <v-col cols="12" lg="6">
          <v-card class="text-center my-6 py-10">
            <v-card-text class="text-h3">页面走丢啦~</v-card-text>
            <v-card-text class="text-h1">404</v-card-text>
            <v-img max-width="200px" aspect-ratio="1" src="@/assets/i_main_out.png" class="mx-auto"></v-img>
            <v-card-text @click="$router.back()">点击返回</v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </v-main>
</template>

<script>
export default {
  name: "NotFound",
}
</script>

<style scoped>

</style>
