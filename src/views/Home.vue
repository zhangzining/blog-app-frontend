<template>
  <div>

      <router-view ></router-view>

    <v-bottom-navigation
        :value="value"
        color="primary"
        fixed
    >
      <v-btn>
        <span>首页</span>

        <v-icon>mdi-home-outline</v-icon>
      </v-btn>

      <v-btn>
        <span>发现</span>

        <v-icon>mdi-earth</v-icon>
      </v-btn>

      <v-btn>
        <v-icon color="primary" size="45" >mdi-plus-circle</v-icon>
      </v-btn>

      <v-btn>
        <span>肤质</span>

        <v-icon>mdi-face-woman-shimmer-outline</v-icon>
      </v-btn>
      <v-btn>
        <span>我的</span>

        <v-icon>mdi-account-outline</v-icon>
      </v-btn>
    </v-bottom-navigation>
  </div>
</template>

<script>
export default {
  name: 'Home',

  components: {},
  data: () => ({
    pageIndex: 0,
    value: 0,
  })
}
</script>
