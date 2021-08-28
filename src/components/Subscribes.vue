<template>
  <v-container class="mt-0 pt-0 mb-15">
    <v-list two-line>
      <v-divider></v-divider>
      <v-subheader>
        关注的人
      </v-subheader>


      <v-list-item
          v-if="items.length"
          :key="item.title"
          v-for="(item, index) in items"
      >
        <v-list-item-avatar size="50">
          <v-img :src="item.avatar"></v-img>
        </v-list-item-avatar>

        <v-list-item-content>
          <v-list-item-title>{{item.username}}</v-list-item-title>
          <v-list-item-subtitle>{{item.subscribes}}个关注 {{item.publications}}篇文章</v-list-item-subtitle>
        </v-list-item-content>
      </v-list-item>
      <v-card-subtitle v-else>还没有关注用户哦</v-card-subtitle>
    </v-list>
  </v-container>
</template>

<script>
export default {
  name: "Subscribes",
  data: () => ({
    items: [
      {username:'斑斑驳驳',avatar:"https://cdn.vuetifyjs.com/images/lists/1.jpg",subscribes:5,publications:10},
      {username:'1斑斑驳驳',avatar:"https://cdn.vuetifyjs.com/images/lists/1.jpg",subscribes:5,publications:20},
      {username:'2斑斑驳驳',avatar:"https://cdn.vuetifyjs.com/images/lists/1.jpg",subscribes:5,publications:110},
      {username:'3斑斑驳驳',avatar:"https://cdn.vuetifyjs.com/images/lists/1.jpg",subscribes:5,publications:1120},
    ]
  }),
  methods: {},
  mounted() {

  }
}
</script>

<style scoped>

</style>
