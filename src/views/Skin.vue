<template>
  <v-main>
    <!--    step 0 开屏页-->
    <v-container v-if="!scores">
      <v-row align="center" justify="center" class="mt-15">
        <v-spacer></v-spacer>
        <v-col cols="auto">
          <v-avatar size="160">
            <v-img width="160px" height="160px" src="@/assets/logo-128.jpg"></v-img>
          </v-avatar>
        </v-col>
        <v-spacer></v-spacer>
      </v-row>
      <v-row align="center" justify="center" class="mt-15">
        <v-col cols="7" class="mt-10">
          <v-btn color="primary" rounded x-large width="100%" to="/skinTest">开始肤质检测</v-btn>
        </v-col>
      </v-row>
    </v-container>
    <!--    step 1 肤质报告-->
    <v-app-bar
        class="text-center"
        flat
        fixed
        align="center"
        height="60px"
        v-if="scores"
    >
      <v-btn elevation="0" class="px-1" rounded to="/skinTest">
        再测一次
      </v-btn>
      <span class="mx-auto">{{username}}</span>
      <v-btn elevation="0" class="px-1 ml-1" rounded>
        分享
      </v-btn>

    </v-app-bar>
    <v-container v-if="scores">

    </v-container>

  </v-main>
</template>

<script>
export default {
  name: "Skin",
  data: () => ({
    scores:undefined,
    username:'斑斑驳驳'

  }),
  methods:{

  },
  mounted() {
    this.scores = this.$store.getters.getScores

  }
}
</script>

<style scoped>

</style>
