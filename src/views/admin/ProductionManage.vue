<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12">
        <v-data-table
            :headers="headers"
            :items="productions"
            item-key="pid"
            class="elevation-1"
            disable-filtering
            disable-sort
            :loading="loading"
            :options.sync="options"
            :server-items-length="total"
            loading-text="正在加载~"
            no-data-text="没有数据"
            no-results-text="找不到哦"
        >
          <template v-slot:top>
            <v-toolbar flat color="secondary">
              <v-toolbar-title>产品管理</v-toolbar-title>
              <v-spacer></v-spacer>
              <v-text-field height="20"
                            dense
                            class="mt-7"
                            v-model="searchProduction"
                            outlined
                            label="产品名称"
                            @keypress.enter.stop=""
              >
                <template v-slot:append>
                  <v-icon @click="">
                    mdi-magnify
                  </v-icon>
                </template>
              </v-text-field>
              <v-btn icon @click="gotoNewProduction">
                <v-icon>mdi-plus-circle-outline</v-icon>
              </v-btn>
            </v-toolbar>
          </template>
          <template v-slot:item.actions="{ item }">
            <v-icon
                @click=""
            >
              mdi-account-minus
            </v-icon>
          </template>
        </v-data-table>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import {rules} from "../../util/util";

export default {
  name: "ProductionManage",
  data: () => ({
    rules: rules,
    AddAdminDialog: false,
    DelAdminDialog: false,
    searchProduction: '',
    headers: [
      {text: '产品名称', value: 'title', align: 'center', sortable: false},
      {text: '品牌', value: 'brand', align: 'center', sortable: false},
      {text: '产品类型', value: 'type', align: 'center', sortable: false},
      {text: '产品规格', value: 'size', align: 'center', sortable: false,},
      {text: '产品参考价格', value: 'price', align: 'center', sortable: false,},
      {text: '产品主要功效', value: 'usage', align: 'center', sortable: false,},
      {text: '产品适合肤质', value: 'forSkin', align: 'center', sortable: false,},
      {text: '创建时间', value: 'createTime', align: 'center', sortable: false,},
      {text: '操作', value: 'actions', align: 'center', sortable: false,},
    ],
    productions: [],
    formDel: {
      pid: '',
    },
    options: {},
    total: 0,
    loading: false,
  }),
  methods:{
    gotoNewProduction(){
      this.$emit('newTab',{title:'新建产品',route:'/admin/newProduction'})
    }
  }
}
</script>

<style scoped>

</style>
