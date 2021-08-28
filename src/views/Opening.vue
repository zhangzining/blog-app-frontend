<template>
  <v-main>
    <v-container>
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
          <v-btn color="primary" rounded x-large width="100%" to="Register" replace>注册</v-btn>
        </v-col>
        <v-col cols="7" class="mt-5">
          <v-btn color="secondary" rounded x-large width="100%" to="Login" replace>登录</v-btn>
        </v-col>
      </v-row>
    </v-container>
  </v-main>
</template>

<script>
export default {
  name: "Opening"
}
</script>

<style scoped>

</style>
