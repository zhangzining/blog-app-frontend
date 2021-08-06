<template>
  <v-container>
    <v-toolbar
        color="white"
        flat
    >
      <template v-slot:extension>
        <v-tabs v-model="tab" slider-size="1" class="px-auto">
          <v-spacer></v-spacer>
          <v-tabs-slider color="primary"></v-tabs-slider>

          <v-tab key="0">
            手机号注册
          </v-tab>
          <v-divider
              class="mx-2"
              vertical
          ></v-divider>
          <v-tab key="1">
            邮箱注册
          </v-tab>
          <v-spacer></v-spacer>
        </v-tabs>
      </template>
    </v-toolbar>

    <v-tabs-items v-model="tab">
      <v-tab-item key="0">
        <v-card flat class="mt-10">

          <v-card-subtitle class="py-0">
            <v-icon>mdi-cellphone</v-icon>
          </v-card-subtitle>
          <v-card-text class="pb-1">
            <v-text-field class="py-0"
                          placeholder="请输入手机号"
                          v-model="forms[0].phoneNum"
                          prefix="+86"
                          hint="请输入11位手机号"
            ></v-text-field>
          </v-card-text>

          <v-card-subtitle class="py-0">
            <v-icon>mdi-shield-lock-outline</v-icon>
          </v-card-subtitle>
          <v-card-text class="pb-1">
            <v-text-field class="py-0"
                          placeholder="请输入验证码"
                          v-model="forms[0].verifyCode"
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
                          hint="长度6-12位，必须包含字母和数字"
            ></v-text-field>
          </v-card-text>
          <v-card-text class="mt-0 pt-0">
            <v-row>
              <v-col cols="8">
                <v-checkbox class="mt-0 pt-0 mx-auto"
                            v-model="forms[0].checked"
                            color="primary"
                >
                  <template v-slot:label>
                    <div>
                      同意
                      <span class="text-decoration-underline text--accent-1">《服务条款》</span>
                    </div>
                  </template>
                </v-checkbox>

              </v-col>
              <v-col cols="auto" >
                <v-chip outlined color="primary" small to="login">已有账号</v-chip>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
        <v-row  align="center" justify="center" class="mb-5">
          <v-col cols="7" >
            <v-btn color="primary" rounded x-large width="100%">注册</v-btn>
          </v-col>

        </v-row>
      </v-tab-item>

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
              <v-icon>mdi-lock-outline</v-icon>
            </v-card-subtitle>
            <v-card-text class="pb-1">
              <v-text-field class="py-0"
                            placeholder="请输入密码"
                            v-model="forms[1].password"
                            hint="长度6-12位，必须包含字母和数字"
              ></v-text-field>
            </v-card-text>
            <v-card-text class="mt-0 pt-0">
              <v-row>
                <v-col cols="8">
                  <v-checkbox class="mt-0 pt-0 mx-auto"
                              v-model="forms[1].checked"
                              color="primary"
                  >
                    <template v-slot:label>
                      <div>
                        同意
                        <span class="text-decoration-underline text--accent-1">《服务条款》</span>
                      </div>
                    </template>
                  </v-checkbox>

                </v-col>
                <v-col cols="auto" >
                  <v-chip outlined color="primary" small to="login">已有账号</v-chip>
                </v-col>
              </v-row>

            </v-card-text>
          </v-card>
          <v-row  align="center" justify="center" class="mt-15 mb-5" >
            <v-col cols="7" >
              <v-btn color="primary" rounded x-large width="100%" >注册</v-btn>
            </v-col>
          </v-row>
        </v-card>
      </v-tab-item>
    </v-tabs-items>
  </v-container>
</template>

<script>
export default {
  name: "Register",
  data: () => ({
    items: ['手机号注册', '邮箱注册'],
    tab: '',
    text: 'asdfasdf',
    forms: [
      {
        phoneNum: '',
        verifyCode: '',
        password: '',
        checked:false
      },
      {
        email: '',
        password: '',
        checked:false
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
