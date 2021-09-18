<template>
  <v-main class="full-height">
    <v-app-bar
        flat
        fixed
        align="center"
        height="60px"
    >
      <v-container class="full-width">
        <v-row justify="center" class="py-0" >
          <v-col class="text-left px-0 mr-n6">
            <v-btn icon @click="$router.back()" class="ml-n3" >
              <v-icon color="lighten-1" >mdi-arrow-left</v-icon>
            </v-btn>
          </v-col>
          <v-col cols="9" class="px-0">
            <v-text-field
                placeholder="搜索"
                rounded
                background-color="grey lighten-2"
                v-model="searchText"
                class="mt-2 mb-n3"
            ></v-text-field>
          </v-col>
          <v-col class="text-right px-0 ml-n6">
            <v-btn icon  class="mr-n3">
              <v-icon color="lighten-1">mdi-magnify</v-icon>
            </v-btn>
          </v-col>
        </v-row>
      </v-container>
    </v-app-bar>

    <v-container class="pt-15" v-if="!isSearching">
      <!--      热门搜索部分-->
      <v-row class="mt-1">
        <v-col cols="auto">
          <v-icon color="red" size="20">mdi-fire</v-icon>
          <span class="text-subtitle-2">热门搜索</span>
        </v-col>
      </v-row>
      <v-row justify="start">
        <v-col cols="auto" class="pt-0 pr-0" v-for="item in hotSearch" :key="item.title">
          <v-chip small @click="searchContent(item.title)">
            {{item.title}}
          </v-chip>
        </v-col>
      </v-row>
      <!--      搜索历史部分-->
      <v-row class="mt-1">
        <v-col cols="auto">
          <span class="text-subtitle-2">搜索历史</span>
        </v-col>
        <v-col cols="auto" class="ml-auto">
          <v-icon size="20">
            mdi-trash-can-outline
          </v-icon>
        </v-col>
      </v-row>
      <v-row justify="start">
        <v-col cols="auto" class="pt-0 pr-0" v-for="his in searchHistory" :key="his.title">
          <v-chip small @click="searchContent(item.title)">
            {{his.title}}
          </v-chip>
        </v-col>
      </v-row>

    </v-container>


    <v-container class="pt-15" v-else>
      <v-tabs
          v-model="tabModel"
          centered
          fixed-tabs
          color="secondary"
      >
        <v-tab key="0">
          产品
        </v-tab>
        <v-tab key="1">
          文章
        </v-tab>
        <v-tab key="2">
          话题
        </v-tab>
      </v-tabs>
      <v-tabs-items v-model="tabModel">
<!--        产品-->
        <v-tab-item key="0">
          <v-list three-line>
            <v-list-item v-for="(li,index) in searchResult[0].list" :key="index">
              <v-list-item-avatar rounded size="70">
                <v-img :src="li.avatar"></v-img>
              </v-list-item-avatar>

              <v-list-item-content>
                <v-list-item-title >{{ li.title }}</v-list-item-title>
                <v-list-item-subtitle >{{li.subtitle}}</v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>
          </v-list>
        </v-tab-item>
<!--        文章-->
        <v-tab-item key="1">
          <v-list three-line>
            <v-list-item v-for="(li,index) in searchResult[1].list" :key="index">
              <v-list-item-avatar rounded size="70">
                <v-img :src="li.avatar"></v-img>
              </v-list-item-avatar>

              <v-list-item-content>
                <v-list-item-title >{{ li.title }}</v-list-item-title>
                <v-list-item-subtitle >{{li.subtitle}}</v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>
          </v-list>
        </v-tab-item>
<!--        话题-->
        <v-tab-item key="2">
          <v-list three-line>
            <v-list-item v-for="(li,index) in searchResult[2].list" :key="index">
              <v-list-item-avatar rounded size="70">
                <v-avatar color="secondary" rounded size="70"><span class="white--text text-h5">{{ li.title }}</span></v-avatar>
              </v-list-item-avatar>
              <v-list-item-content>
                <v-list-item-title >{{ li.title }}</v-list-item-title>
                <v-list-item-subtitle >{{li.subtitle}}</v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>
          </v-list>
        </v-tab-item>


      </v-tabs-items>

    </v-container>

  </v-main>
</template>

<script>
export default {
  name: "Search",
  data: () => ({
    tabModel:0,
    searchText:'',
    hotSearch:[
      {title:"今日说法"},
      {title:"影视飓风1"},
      {title:"影视飓风2"},
      {title:"影视飓风3"},
    ],
    searchHistory:[
      {title:"今日说法"},
      {title:"影视飓风"},
      {title:"roomTour"},
      {title:"nikon"},
    ],
    searchResult:[
      {
        type:"1",
        list:[
          {
            avatar:"https://cdn.vuetifyjs.com/images/lists/1.jpg",
            title:"洗发水3",
            subtitle:"海飞丝500ml装"
          },{
            avatar:"https://cdn.vuetifyjs.com/images/lists/2.jpg",
            title:"洗发水4",
            subtitle:"海飞丝500mefaefaewfawefaewfaewfa weawefawefa wefaefaewffeafl装"
          }
        ]
      },
      {
        type:"2",
        list:[
          {
            avatar:"https://cdn.vuetifyjs.com/images/lists/1.jpg",
            title:"吃了么您",
            subtitle:"用户名"
          },{
            avatar:"https://cdn.vuetifyjs.com/images/lists/2.jpg",
            title:"你在想peach",
            subtitle:"不知名用户"
          }
        ]
      },
      {
        type:"3",
        list:[
          {
            title:"#海飞丝",
            subtitle: "100W"
          },{
            title:"#what's up",
            subtitle: "12K"
          }
        ]
      }
    ]

  }),
  computed:{
    isSearching(){
      return this.searchText !== ''
    }
  },
  methods:{
    searchContent(p){
      this.searchText = p
    }
  }
}
</script>

<style scoped>

</style>

smartDeviceType:
ownerName:
monitorName:
productName:
deviceFirm:
name:
page: 1
row: 10
total: 0
records: 0
communityId: 7021061710130031380079

smartDeviceType:
ownerName:
monitorName:
productName:
deviceFirm:
name:
page: 1
row: 10
total: 0
records: 0
communityId: 7021061710130031380079

