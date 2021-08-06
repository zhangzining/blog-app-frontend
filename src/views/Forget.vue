<template>
  <v-container>
    <!--    顶部tab栏-->
    <v-toolbar
        color="white"
        flat
    >
      <template v-slot:extension>
        <v-tabs v-model="tab" slider-size="1" class="px-auto">
          <v-spacer></v-spacer>
          <v-tabs-slider color="primary"></v-tabs-slider>

          <v-tab key="0">
            找回密码
          </v-tab>
          <v-spacer></v-spacer>
        </v-tabs>
      </template>
    </v-toolbar>
    <!--tab item 1-->
    <v-tabs-items v-model="tab">
      <v-tab-item key="0">
        <v-card flat class="mt-5">
          <!--选择手机或者邮箱登录-->
          <v-card-subtitle class="py-0">
            <v-icon>mdi-cellphone</v-icon>
          </v-card-subtitle>
          <v-card-text class="pb-1">
            <v-text-field class="py-0"
                          placeholder="请输入手机号"
                          v-model="forms[0].phoneNum"
                          prefix="+86"
            ></v-text-field>
          </v-card-text>


          <v-card-subtitle class="py-0">
            <v-icon>mdi-shield-lock-outline</v-icon>
          </v-card-subtitle>
          <v-card-text class="pb-1">
            <v-text-field class="py-0"
                          placeholder="请输入验证码"
                          v-model="forms[1].verifyCode"
            >
              <template v-slot:append>
                <v-chip small disabled>
                  获取验证码
                </v-chip>
              </template>
            </v-text-field>
          </v-card-text>


          <v-card-subtitle class="py-0">
            <v-icon>mdi-lock-outline</v-icon>
          </v-card-subtitle>
          <v-card-text class="pb-1">
            <v-text-field class="py-0"
                          placeholder="请输入密码"
                          v-model="forms[0].password"
            ></v-text-field>
          </v-card-text>

          <v-card-subtitle class="py-0">
            <v-icon>mdi-lock-outline</v-icon>
          </v-card-subtitle>
          <v-card-text class="pb-1">
            <v-text-field class="py-0"
                          placeholder="请再次输入密码"
                          v-model="forms[0].password"
            ></v-text-field>
          </v-card-text>

        </v-card>
        <v-row align="center" justify="center" class=" ">
          <v-col cols="7" class="pb-0">
            <v-btn color="primary" rounded x-large width="100%">修改</v-btn>
          </v-col>

        </v-row>
        <v-row align="center" justify="center" class="mb-5">
          <v-col cols="7" >
            <v-btn color="secondary" rounded x-large width="100%" to="/login">取消</v-btn>
          </v-col>

        </v-row>
      </v-tab-item>

    </v-tabs-items>
  </v-container>
</template>

<script>
export default {
  name: "Forget",
  data: () => ({
    items: ['手机号注册', '邮箱注册'],
    tab: '',
    subTab: '',
    text: 'asdfasdf',
    forms: [
      {
        phoneNum: '',
        verifyCode: '',
        password: '',
        checked: false
      },
      {
        email: '',
        password: '',
        checked: false
      }
    ],

  })
}
</script>

<style scoped>

</style>
