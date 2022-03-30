<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12">
        <v-card>
          <v-card-title class="ma-0 mb-2 bg-secondary-color">
            修改试卷
            <v-btn icon class="ml-auto">
              <v-tooltip bottom>
                <template v-slot:activator="{ on, attrs }">
                  <v-icon v-bind="attrs"
                          v-on="on"
                          @click="commitPaper"
                  >
                    mdi-check-circle-outline
                  </v-icon>
                </template>
                <span>提交</span>
              </v-tooltip>
            </v-btn>
          </v-card-title>

          <!--      表单部分-->
          <v-card-text>
            <v-row>
              <v-col cols="3" class="pb-0">
                <v-text-field v-model="form.title"
                              height="20"
                              clearable
                              dense
                              outlined
                              label="标题"
                              ref="title"
                              :rules="[rules.required,rules.maxLength(40)]"
                              :counter="40"
                ></v-text-field>
              </v-col>
              <v-col cols="3" class="pb-0">
                <v-select v-model="form.type"
                          height="20"
                          clearable
                          :items="types"
                          dense
                          outlined
                          label="类型"
                          item-text="valueName"
                          item-value="value"
                >
                </v-select>
              </v-col>
              <v-col cols="3" class="pb-0">
                <v-text-field v-model="form.duration"
                              :disabled="form.type==='unlimited'"
                              height="20"
                              clearable
                              dense
                              type="number"
                              suffix="分钟"
                              outlined
                              label="测试时长"
                              ref="duration"
                ></v-text-field>
              </v-col>
              <v-col cols="3" class="pb-0">
                <v-menu
                    ref="menu"
                    v-model="menu"
                    :close-on-content-click="false"
                    :return-value.sync="form.expireTime"
                    transition="scale-transition"
                    offset-y
                    min-width="auto"
                >
                  <template v-slot:activator="{ on, attrs }">
                    <v-text-field
                        dense
                        outlined
                        v-model="form.expireTime"
                        label="过期时间"
                        readonly
                        v-bind="attrs"
                        v-on="on"
                    ></v-text-field>
                  </template>
                  <v-date-picker
                      :month-format="monthFormat"
                      :weekday-format="weekdayFormat"
                      :header-date-format="headerDateFormat"
                      v-model="form.expireTime"
                      no-title
                      scrollable
                  >
                    <v-spacer></v-spacer>
                    <v-btn
                        text
                        color="primary"
                        @click="menu = false"
                    >
                      取消
                    </v-btn>
                    <v-btn
                        text
                        color="primary"
                        @click="$refs.menu.save(form.expireTime)"
                    >
                      确定
                    </v-btn>
                  </v-date-picker>
                </v-menu>
              </v-col>
              <v-col cols="4" class="pb-0">
                <v-text-field v-model="form.tag"
                              height="20"
                              clearable
                              dense
                              outlined
                              label="标签"
                              :rules="[rules.required,rules.maxLength(20)]"
                              :counter="20"
                              ref="tag"
                ></v-text-field>
              </v-col>
              <v-col cols="8" class="pb-0">
                <v-text-field v-model="form.summary"
                              height="20"
                              clearable
                              dense
                              outlined
                              label="简介"
                              :rules="[rules.required,rules.maxLength(45)]"
                              :counter="45"
                              ref="summary"
                ></v-text-field>
              </v-col>
            </v-row>
          </v-card-text>
          <!--      表格部分-->
          <v-simple-table>
            <template v-slot:default>
              <thead>
              <tr>
                <th class="text-center">序号</th>
                <th class="text-center">类型</th>
                <th class="text-center">分值</th>
                <th class="text-center">题目</th>
                <th class="text-center">选项1</th>
                <th class="text-center">选项2</th>
                <th class="text-center">选项3</th>
                <th class="text-center">选项4</th>
                <th class="text-center">答案</th>
                <th class="text-center">
                  <v-btn icon>
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on, attrs }">
                        <v-icon v-bind="attrs"
                                v-on="on"
                                @click="addNewLine"
                        >
                          mdi-plus-circle-outline
                        </v-icon>
                      </template>
                      <span>新增</span>
                    </v-tooltip>
                  </v-btn>
                </th>
              </tr>
              </thead>
              <tbody>
<!--              旧题目-->
              <tr v-for="(item,i) in existedQuestions">
                <td>{{ i + 1 }}</td>
                <!--                题目类型-->
                <td class="px-1">
                  <v-select
                      class="pt-1 "
                      dense
                      outlined
                      v-model="item.type"
                      :items="questionTypes"
                      item-text="valueName"
                      item-value="value"
                  ></v-select>
                </td>
                <!--                题目分值-->
                <td class="px-1">
                  <v-text-field
                      class="pt-1"
                      dense
                      type="number"
                      v-model="item.score"
                      outlined
                  ></v-text-field>
                </td>
                <!--                题目-->
                <td class="px-1">
                  <v-text-field
                      class="pt-1"
                      dense
                      v-model="item.title"
                      outlined
                      :rules="[rules.required,rules.maxLength(45)]"
                      :counter="45"
                  ></v-text-field>
                </td>
                <!--                选项1-->
                <td class="px-1">
                  <v-text-field
                      class="pt-1"
                      dense
                      v-model="item.option1"
                      outlined
                      :rules="[rules.required,rules.maxLength(30)]"
                      :counter="30"
                  ></v-text-field>
                </td>
                <!--                选项2-->
                <td class="px-1">
                  <v-text-field
                      class="pt-1"
                      :disabled="item.type==='fill'"
                      dense
                      v-model="item.option2"
                      outlined
                      :rules="[rules.required,rules.maxLength(30)]"
                      :counter="30"
                  ></v-text-field>
                </td>
                <!--                选项3-->
                <td class="px-1">
                  <v-text-field
                      class="pt-1"
                      :disabled="item.type==='choose' || item.type==='fill'"
                      dense
                      v-model="item.option3"
                      outlined
                      :rules="[rules.required,rules.maxLength(30)]"
                      :counter="30"
                  ></v-text-field>
                </td>
                <!--                选项4-->
                <td class="px-1">
                  <v-text-field
                      class="pt-1"
                      :disabled="item.type==='choose' || item.type==='fill'"
                      dense
                      v-model="item.option4"
                      outlined
                      :rules="[rules.required,rules.maxLength(30)]"
                      :counter="30"
                  ></v-text-field>
                </td>
                <!--               答案-->
                <td class="px-1">
                  <v-radio-group class="ma-0 pa-0" hide-details dense v-if="item.type==='single'"
                                 v-model="item.answers">
                    <v-radio value="A" label="A" class="ma-0 pa-0"></v-radio>
                    <v-radio value="B" label="B" class="ma-0 pa-0"></v-radio>
                    <v-radio value="C" label="C" class="ma-0 pa-0"></v-radio>
                    <v-radio value="D" label="D" class="ma-0 pa-0"></v-radio>
                  </v-radio-group>
                  <div v-if="item.type==='multi'">
                    <v-checkbox class="ma-0 pa-0" v-model="item.answers" value="A" label="A" hide-details
                                dense></v-checkbox>
                    <v-checkbox class="ma-0 pa-0" v-model="item.answers" value="B" label="B" hide-details
                                dense></v-checkbox>
                    <v-checkbox class="ma-0 pa-0" v-model="item.answers" value="C" label="C" hide-details
                                dense></v-checkbox>
                    <v-checkbox class="ma-0 pa-0" v-model="item.answers" value="D" label="D" hide-details
                                dense></v-checkbox>
                  </div>
                  <v-radio-group class="ma-0 pa-0" hide-details dense v-if="item.type==='choose'"
                                 v-model="item.answers">
                    <v-radio value="A" label="A" class="ma-0 pa-0 py-1 mt-2"></v-radio>
                    <v-radio value="B" label="B" class="ma-0 pa-0 py-1 mb-2"></v-radio>
                  </v-radio-group>
                </td>
                <!--                操作-->
                <td class="px-1 text-center">
                  <v-btn icon>
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on, attrs }">
                        <v-icon v-bind="attrs"
                                v-on="on"
                                @click="commitEditLine(item)"
                        >
                          mdi-checkbox-marked-circle-outline
                        </v-icon>
                      </template>
                      <span>修改</span>
                    </v-tooltip>
                  </v-btn>
                  <v-btn icon>
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on, attrs }">
                        <v-icon v-bind="attrs"
                                v-on="on"
                                @click="commitRemoveLine(item)"
                        >
                          mdi-minus-circle-outline
                        </v-icon>
                      </template>
                      <span>删除</span>
                    </v-tooltip>
                  </v-btn>
                </td>
              </tr>
<!--              新题目-->
              <tr v-for="(item,i) in newQuestions">
                <td>{{ i + existedQuestions.length+1 }}</td>
                <!--                题目类型-->
                <td class="px-1">
                  <v-select
                      class="pt-1 "
                      dense
                      outlined
                      v-model="item.type"
                      :items="questionTypes"
                      item-text="valueName"
                      item-value="value"
                  ></v-select>
                </td>
                <!--                题目分值-->
                <td class="px-1">
                  <v-text-field
                      class="pt-1"
                      dense
                      type="number"
                      v-model="item.score"
                      outlined
                  ></v-text-field>
                </td>
                <!--                题目-->
                <td class="px-1">
                  <v-text-field
                      class="pt-1"
                      dense
                      v-model="item.title"
                      outlined
                      :rules="[rules.required,rules.maxLength(45)]"
                      :counter="45"
                  ></v-text-field>
                </td>
                <!--                选项1-->
                <td class="px-1">
                  <v-text-field
                      class="pt-1"
                      dense
                      v-model="item.option1"
                      outlined
                      :rules="[rules.required,rules.maxLength(30)]"
                      :counter="30"
                  ></v-text-field>
                </td>
                <!--                选项2-->
                <td class="px-1">
                  <v-text-field
                      class="pt-1"
                      :disabled="item.type==='fill'"
                      dense
                      v-model="item.option2"
                      outlined
                      :rules="[rules.required,rules.maxLength(30)]"
                      :counter="30"
                  ></v-text-field>
                </td>
                <!--                选项3-->
                <td class="px-1">
                  <v-text-field
                      class="pt-1"
                      :disabled="item.type==='choose' || item.type==='fill'"
                      dense
                      v-model="item.option3"
                      outlined
                      :rules="[rules.required,rules.maxLength(30)]"
                      :counter="30"
                  ></v-text-field>
                </td>
                <!--                选项4-->
                <td class="px-1">
                  <v-text-field
                      class="pt-1"
                      :disabled="item.type==='choose' || item.type==='fill'"
                      dense
                      v-model="item.option4"
                      outlined
                      :rules="[rules.required,rules.maxLength(30)]"
                      :counter="30"
                  ></v-text-field>
                </td>
                <!--               答案-->
                <td class="px-1">
                  <v-radio-group class="ma-0 pa-0" hide-details dense v-if="item.type==='single'"
                                 v-model="item.answers">
                    <v-radio value="A" label="A" class="ma-0 pa-0"></v-radio>
                    <v-radio value="B" label="B" class="ma-0 pa-0"></v-radio>
                    <v-radio value="C" label="C" class="ma-0 pa-0"></v-radio>
                    <v-radio value="D" label="D" class="ma-0 pa-0"></v-radio>
                  </v-radio-group>
                  <div v-if="item.type==='multi'">
                    <v-checkbox class="ma-0 pa-0" v-model="item.answers" value="A" label="A" hide-details
                                dense></v-checkbox>
                    <v-checkbox class="ma-0 pa-0" v-model="item.answers" value="B" label="B" hide-details
                                dense></v-checkbox>
                    <v-checkbox class="ma-0 pa-0" v-model="item.answers" value="C" label="C" hide-details
                                dense></v-checkbox>
                    <v-checkbox class="ma-0 pa-0" v-model="item.answers" value="D" label="D" hide-details
                                dense></v-checkbox>
                  </div>
                  <v-radio-group class="ma-0 pa-0" hide-details dense v-if="item.type==='choose'"
                                 v-model="item.answers">
                    <v-radio value="A" label="A" class="ma-0 pa-0 py-1 mt-2"></v-radio>
                    <v-radio value="B" label="B" class="ma-0 pa-0 py-1 mb-2"></v-radio>
                  </v-radio-group>
                </td>
                <!--                操作-->
                <td class="px-1 text-center">
                  <v-btn icon>
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on, attrs }">
                        <v-icon v-bind="attrs"
                                v-on="on"
                                @click="commitNewLine(item,i)"
                        >
                          mdi-checkbox-marked-circle-plus-outline
                        </v-icon>
                      </template>
                      <span>新增</span>
                    </v-tooltip>
                  </v-btn>
                  <v-btn icon>
                    <v-tooltip bottom>
                      <template v-slot:activator="{ on, attrs }">
                        <v-icon v-bind="attrs"
                                v-on="on"
                                @click="removeNewLine(item)"
                        >
                          mdi-minus-circle-outline
                        </v-icon>
                      </template>
                      <span>删除</span>
                    </v-tooltip>
                  </v-btn>
                </td>
              </tr>
              </tbody>
            </template>
          </v-simple-table>

        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import {rules, simpleCopyBySrc, simpleCopy, printMsg} from "../../util/util";

export default {
  name: "editPaper",
  data: () => ({
    date: '',
    menu: '',
    rules: rules,
    form: {
      pid:'',
      title: '',
      type: '',
      duration: '',
      tag: '',
      summary: '',
      expireTime: '',
    },
    existedQuestions: [],
    newQuestions: [],
    types: [
      {value: 'limited', valueName: "限时"},
      {value: 'unlimited', valueName: "不限时"},
      {value: 'today', valueName: "每日答题"},
    ],
    questionTypes: [
      {value: 'single', valueName: "单选"},
      {value: 'multi', valueName: "多选"},
      {value: 'choose', valueName: "判断"},
      {value: 'fill', valueName: "填空"},
    ],
    formCommit: {
      pid:'',
      title: '',
      type: '',
      duration: '',
      tag: '',
      summary: '',
      expireTime: '',
    }
  }),
  methods: {
    monthFormat(a) {
      return a.split('-')[1].replace('0', '') + '月'
    },
    weekdayFormat(a) {
      let week = ['日', '一', '二', '三', '四', '五', '六']
      let b = parseInt(a.split('-')[2]) - 15
      return week[b]
    },
    headerDateFormat(a) {
      let b = a.split('-')
      if (b.length === 2) {
        return `${b[0]}年${b[1]}月`
      } else {
        return `${b[0]}年`
      }
    },
    addNewLine() {
      this.newQuestions.push({
        type: '',
        title: '',
        option1: '',
        option2: '',
        option3: '',
        option4: '',
        answers: [],
        score: '',
      })
    },
    removeNewLine(index) {
      this.newQuestions.splice(index, 1)
    },
    getKeyValues(key, store) {
      let data = {
        key: key
      }
      this.$http.post('constant/listConstant', data).then(res => {
        this[store] = res.data[0].values
      }).catch(res => {
        this[store] = []
      })
    },
    commitPaper() {
      if (!this.checkForm()) {
        this.$emit("toast", "请填写试卷基本信息", 1000, true)
        return
      }

      this.$http.post('paper/updatePaper', this.formCommit).then(res => {
        this.$emit("toast", "修改成功")
        this.$emit('closeTab', {title: '修改试卷'})
      }).catch(res => {
        this.$emit("toast", res.msg)
      })

    },
    commitNewLine(item,i){
      if (!this.checkQuestions(item)) return

      item.pid = this.form.pid
      this.$http.post('question/addQuestion', item).then(res => {
        this.$emit("toast", "增加成功")
        this.getPaperQuestion(this.form.pid)
        this.newQuestions.splice(i,1)
      }).catch(res => {
        this.$emit("toast", res.msg)
      })
    },
    commitRemoveLine(item){
      let data = {qid:item.qid}
      this.$http.post('question/deleteQuestion', data).then(res => {
        this.$emit("toast", "删除成功")
        this.getPaperQuestion(this.form.pid)
      }).catch(res => {
        this.$emit("toast", res.msg)
      })
    },
    commitEditLine(item){
      if (!this.checkQuestions(item)) return

      this.$http.post('question/updateQuestion', item).then(res => {
        this.$emit("toast", "修改成功")
        this.getPaperQuestion(this.form.pid)
      }).catch(res => {
        this.$emit("toast", res.msg)
      })
    },
    checkForm() {
      simpleCopyBySrc(this.form, this.formCommit)
      if (this.formCommit.type === 'unlimited') this.formCommit.duration = '不限时'
      return !!this.formCommit.title && !!this.formCommit.duration && !!this.formCommit.title && !!this.formCommit.tag && !!this.formCommit.summary && !!this.formCommit.expireTime
    },
    checkQuestions(item) {
      // 开始判断
      if (!item.title || !item.type || !item.score) {
        this.$emit("toast", `请填写题目信息`, 1000, true)
        return false
      }
      // 单选
      if (item.type === 'single') {
        if (!item.option1 || !item.option2 || !item.option3 || !item.option4) {
          this.$emit("toast", `请填写选项`, 1000, true)
          return false
        }
        let res = String(item.answers)
        if (!res) {
          this.$emit("toast", `请选择答案`, 1000, true)
          return false
        }
        item.answers = res
      }
      // 多选
      if (item.type === 'multi') {
        if (!item.option1 || !item.option2 || !item.option3 || !item.option4) {
          this.$emit("toast", `请填写选项`, 1000, true)
          return false
        }
        let res = String(item.answers)
        if (!res) {
          this.$emit("toast", `请选择答案`, 1000, true)
          return false
        }
        item.answers = String(item.answers.sort())
      }
      // 选择
      if (item.type === 'choose') {
        if (!item.option1 || !item.option2) {
          this.$emit("toast", `请填写选项`, 1000, true)
          return false
        } else {
          item.option3 = ''
          item.option4 = ''
        }
        let res = String(item.answers)
        if (!res) {
          this.$emit("toast", `请选择答案`, 1000, true)
          return false
        }
        item.answers = res
      }
      // 填空
      if (item.type === 'fill') {
          if (!item.option1) {
            this.$emit("toast", `请填写选项`, 1000, true)
            return false
          } else {
            item.option2 = ''
            item.option3 = ''
            item.option4 = ''
          }
        item.answers = ""
        }
      return true
    },
    getPaperQuestion(pid) {
      let data = {
        pid: pid
      }
      this.$http.post('paper/listPaperQuestion', data).then(res => {
        let response = res.data ? res.data : []
        // 拷贝基本信息
        simpleCopy(response, this.form)
        this.form.expireTime = this.form.expireTime.split('T')[0]
        let reQuestions = response.questions
        if (reQuestions) {
          this.existedQuestions = []
          for (let i = 0; i < reQuestions.length; i++) {
            this.existedQuestions.push({
              type: '',
              title: '',
              option1: '',
              option2: '',
              option3: '',
              option4: '',
              answers: [],
              score: '',
              qid:''
            })
            simpleCopy(reQuestions[i],this.existedQuestions[i])
            if (this.existedQuestions[i].answers.split(',').length>1){
              this.existedQuestions[i].answers = this.existedQuestions[i].answers.split(',')
            }
          }
        }
        printMsg(this.existedQuestions)
      }).catch(res => {
        this.$emit("toast", res.msg)
      })
    }
  },
  mounted() {
    this.getPaperQuestion(this.$route.query.pid)
  }
}
</script>

<style scoped>

</style>
