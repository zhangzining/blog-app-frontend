<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12">
        <v-card>
          <v-card-title class="ma-0 mb-2 bg-secondary-color">
            试卷详情

          </v-card-title>

          <!--      表单部分-->
          <v-card-text>
            <v-row>
              <v-col cols="3" class="pb-0">
                <v-text-field v-model="form.title"
                              height="20"

                              dense
                              outlined
                              readonly
                              label="标题"
                              ref="title"
                              :rules="[rules.required,rules.maxLength(40)]"
                              :counter="40"
                ></v-text-field>
              </v-col>
              <v-col cols="3" class="pb-0">
                <v-select v-model="form.type"
                          height="20"

                          :items="types"
                          dense
                          readonly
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

                              dense
                              readonly
                              type="number"
                              suffix="分钟"
                              outlined
                              label="测试时长"
                              ref="duration"
                ></v-text-field>
              </v-col>
              <v-col cols="3" class="pb-0">
                <v-text-field
                    dense
                    outlined
                    v-model="form.expireTime"
                    label="过期时间"
                    readonly
                ></v-text-field>
              </v-col>
              <v-col cols="4" class="pb-0">
                <v-text-field v-model="form.tag"
                              height="20"

                              dense
                              readonly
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

                              dense
                              readonly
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
                      readonly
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
                      readonly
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
                      readonly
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
                      readonly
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
                      readonly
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
                      readonly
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
                      readonly
                      v-model="item.option4"
                      outlined
                      :rules="[rules.required,rules.maxLength(30)]"
                      :counter="30"
                  ></v-text-field>
                </td>
                <!--               答案-->
                <td class="px-1">
                  <v-radio-group class="ma-0 pa-0" hide-details dense v-if="item.type==='single'" readonly
                                 v-model="item.answers">
                    <v-radio value="A" label="A" class="ma-0 pa-0"></v-radio>
                    <v-radio value="B" label="B" class="ma-0 pa-0"></v-radio>
                    <v-radio value="C" label="C" class="ma-0 pa-0"></v-radio>
                    <v-radio value="D" label="D" class="ma-0 pa-0"></v-radio>
                  </v-radio-group>
                  <div v-if="item.type==='multi'">
                    <v-checkbox class="ma-0 pa-0" v-model="item.answers" value="A" label="A" hide-details readonly
                                dense></v-checkbox>
                    <v-checkbox class="ma-0 pa-0" v-model="item.answers" value="B" label="B" hide-details readonly
                                dense></v-checkbox>
                    <v-checkbox class="ma-0 pa-0" v-model="item.answers" value="C" label="C" hide-details readonly
                                dense></v-checkbox>
                    <v-checkbox class="ma-0 pa-0" v-model="item.answers" value="D" label="D" hide-details readonly
                                dense></v-checkbox>
                  </div>
                  <v-radio-group class="ma-0 pa-0" hide-details dense v-if="item.type==='choose'" readonly
                                 v-model="item.answers">
                    <v-radio value="A" label="A" class="ma-0 pa-0 py-1 mt-2"></v-radio>
                    <v-radio value="B" label="B" class="ma-0 pa-0 py-1 mb-2"></v-radio>
                  </v-radio-group>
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
  name: "detailPaper",
  data: () => ({
    date: '',
    menu: '',
    rules: rules,
    form: {
      pid: '',
      title: '',
      type: '',
      duration: '',
      tag: '',
      summary: '',
      expireTime: '',
    },
    existedQuestions: [],
    types: [
      {value: 'limited', valueName: "限时"},
      {value: 'unlimited', valueName: "不限时"},
    ],
    questionTypes: [
      {value: 'single', valueName: "单选"},
      {value: 'multi', valueName: "多选"},
      {value: 'choose', valueName: "判断"},
      {value: 'fill', valueName: "填空"},
    ],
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
    getPaperQuestion(pid) {
      let data = {
        pid: pid,
        uid: this.$store.state.uid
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
              qid: ''
            })
            simpleCopy(reQuestions[i], this.existedQuestions[i])
            if (this.existedQuestions[i].answers.split(',').length > 1) {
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
