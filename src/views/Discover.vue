<template>
  <v-main>
    <v-app-bar
        flat
        fixed
        align="center"
        height="60px"
        color="white"
    >
      <v-container>
        <v-row justify="center" class="py-0">
          <v-col cols="12" class="px-0">
            <v-chip color="grey lighten-2" class="full-width" to="/search">
              <v-icon size="20" color="grey lighten-1">mdi-magnify</v-icon>
              &nbsp;<span class="text--lighten-1">搜索感兴趣的文章</span>
            </v-chip>
          </v-col>
        </v-row>
      </v-container>


    </v-app-bar>
    <v-container class="pt-15">
      <v-tabs
          v-model="tabModel"
          center-active
          color="secondary"
          :show-arrows="false"
          class="ml-n6"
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
        <v-tab key="3">
          话题
        </v-tab>
        <v-tab key="4">
          话题
        </v-tab>
        <v-tab key="5">
          话题
          话题
        </v-tab>
        <v-tab key="6">
          话题
        </v-tab>
      </v-tabs>
      <v-tabs-items v-model="tabModel">
        <!--        产品-->
        <v-tab-item key="0">
          <v-list three-line>
            <v-list-item v-for="(li,index) in searchResult[0].list" :key="index" to="/production/1234">
              <v-list-item-avatar rounded size="70">
                <v-img :src="li.avatar"></v-img>
              </v-list-item-avatar>

              <v-list-item-content>
                <v-list-item-title>{{ li.title }}</v-list-item-title>
                <v-list-item-subtitle>{{ li.subtitle }}</v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>
          </v-list>
        </v-tab-item>
        <!--        文章-->
        <v-tab-item key="1">
          <v-list three-line>
            <v-list-item v-for="(li,index) in searchResult[1].list" :key="index" to="/article/1234">
              <v-list-item-avatar rounded size="70">
                <v-img :src="li.avatar"></v-img>
              </v-list-item-avatar>

              <v-list-item-content>
                <v-list-item-title>{{ li.title }}</v-list-item-title>
                <v-list-item-subtitle>{{ li.subtitle }}</v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>
          </v-list>
        </v-tab-item>
        <!--        话题-->
        <v-tab-item key="2">
          <v-list three-line>
            <v-list-item v-for="(li,index) in searchResult[2].list" :key="index">
              <v-list-item-avatar rounded size="70">
                <v-avatar color="secondary" rounded size="70"><span class="white--text text-h5">{{ li.title }}</span>
                </v-avatar>
              </v-list-item-avatar>
              <v-list-item-content>
                <v-list-item-title>{{ li.title }}</v-list-item-title>
                <v-list-item-subtitle>{{ li.subtitle }}</v-list-item-subtitle>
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
  name: "Discover",
  data: () => ({
    tabModel: 0,
    searchText: '',
    hotSearch: [
      {title: "今日说法"},
      {title: "影视飓风1"},
      {title: "影视飓风2"},
      {title: "影视飓风3"},
    ],
    searchHistory: [
      {title: "今日说法"},
      {title: "影视飓风"},
      {title: "roomTour"},
      {title: "nikon"},
    ],
    searchResult: [
      {
        type: "1",
        list: [
          {
            avatar: "https://cdn.vuetifyjs.com/images/lists/1.jpg",
            title: "洗发水3",
            subtitle: "海飞丝500ml装"
          }, {
            avatar: "https://cdn.vuetifyjs.com/images/lists/2.jpg",
            title: "洗发水4",
            subtitle: "海飞丝500mefaefaewfawefaewfaewfa weawefawefa wefaefaewffeafl装"
          }
        ]
      },
      {
        type: "2",
        list: [
          {
            avatar: "https://cdn.vuetifyjs.com/images/lists/1.jpg",
            title: "吃了么您",
            subtitle: "用户名"
          }, {
            avatar: "https://cdn.vuetifyjs.com/images/lists/2.jpg",
            title: "你在想peach",
            subtitle: "不知名用户"
          }
        ]
      },
      {
        type: "3",
        list: [
          {
            title: "#海飞丝",
            subtitle: "100W"
          }, {
            title: "#what's up",
            subtitle: "12K"
          }
        ]
      }
    ]
  }),

}
</script>

<style scoped>

</style>
