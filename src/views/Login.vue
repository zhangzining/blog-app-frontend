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
            密码登录
          </v-tab>
          <v-divider
              class="mx-2"
              vertical
          ></v-divider>
          <v-tab key="1">
            验证码登录
          </v-tab>
          <v-spacer></v-spacer>
        </v-tabs>
      </template>
    </v-toolbar>
    <!--tab item 1-->
    <v-tabs-items v-model="tab">
      <v-tab-item key="0">
        <v-card flat class="mt-10">
          <!--选择手机或者邮箱登录-->
          <v-card-subtitle class="py-0">
            <v-icon>mdi-cellphone</v-icon>
            /
            <v-icon size="26">mdi-email-outline</v-icon>
          </v-card-subtitle>
          <v-card-text class="pb-1">
            <v-text-field class="py-0"
                          placeholder="请输入手机号或者邮箱账号"
                          v-model="forms[0].phoneNum"
            ></v-text-field>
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
          <v-card-text class="mt-0 pt-0">
            <v-row>
              <v-col cols="auto">
                <v-chip outlined color="primary" small to="/forget">忘记密码</v-chip>
              </v-col>
              <v-col cols="auto" class="ml-auto">
                <v-chip outlined color="primary" small to="/register">现在注册</v-chip>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
        <v-row align="center" justify="center" class="mt-15 mb-5">
          <v-col cols="7">
            <v-btn color="primary" rounded x-large width="100%">登录</v-btn>
          </v-col>

        </v-row>
      </v-tab-item>
      <!--tab item 2-->
      <v-tab-item key="1">
        <v-card flat>
          <v-card flat class="mt-10">

            <v-card-subtitle class="py-0">
              <v-icon>mdi-email-outline</v-icon>
            </v-card-subtitle>
            <v-card-text class="pb-1">
              <v-text-field class="py-0"
                            placeholder="请输入邮箱"
                            v-model="forms[1].email"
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
            <v-card-text class="mt-0 pt-0">
              <v-row>
                <v-col cols="auto">
                  <v-chip outlined color="primary" small to="/forget">忘记密码</v-chip>
                </v-col>
                <v-col cols="auto" class="ml-auto">
                  <v-chip outlined color="primary" small to="/register">现在注册</v-chip>
                </v-col>
              </v-row>

            </v-card-text>
          </v-card>
          <v-row align="center" justify="center" class="mt-15 mb-5">
            <v-col cols="7">
              <v-btn color="primary" rounded x-large width="100%">登录</v-btn>
            </v-col>
          </v-row>
        </v-card>
      </v-tab-item>
    </v-tabs-items>
  </v-container>
</template>

<script>
export default {
  name: "Login",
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
    rules: {
      phone: [val => (val || '').length === 11 || '请输入正确的手机号'],
    }
  })
}
</script>

<style scoped>

</style>
