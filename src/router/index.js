import Vue from 'vue'
import VueRouter from 'vue-router'
import store from '../store'

Vue.use(VueRouter)

const routes = [
  {path: '/', name: 'EntryShow', component: () => import("../views/EntryShow.vue")},
  {path: '/open', name: 'Opening', component: () => import("../views/Opening.vue")},
  {path: '/home', name: 'Home', component: () => import("../views/Home.vue"), redirect:'/home/index',
    children:[
      {path:'index',name: 'Index',component: ()=> import("../views/Index.vue")},
      {path:'discover',name: 'Discover',component: ()=> import("../views/Discover.vue")},
      {path:'skin',name: 'Skin',component: ()=> import("../views/Skin.vue")},
      {path:'mine',name: 'Mine',component: ()=> import("../views/Mine.vue")},
    ]
  },
  {path: '/about', name: 'About', component: () => import("../views/About.vue")},
  {path: '/search', name: 'Search', component: () => import("../views/Search.vue")},

  {path: '/newArticle', name: 'NewArticle', component: () => import("../views/NewArticle.vue")},
  {path: '/newReview', name: 'NewReview', component: () => import("../views/NewReview.vue")},
  {path: '/skinTest', name: 'SkinTest', component: () => import("../views/SkinTest.vue")},

  {path: '/messages', name: 'Messages', component: () => import("../views/Messages.vue")},

  {path: '/message/:mid', name: 'Message', component: () => import("../views/Message.vue")},
  {path: '/production/:pid', name: 'Production', component: () => import("../views/Production.vue")},
  {path: '/article/:aid', name: 'Article', component: () => import("../views/Article.vue")},
  {path: '/userInfo/:uid', name: 'UserInfo', component: () => import("../views/UserInfo.vue")},

  {path: '/register', name: 'Register', component: () => import('../views/Register.vue')},
  {path: '/login', name: 'Login', component: () => import('../views/Login.vue')},
  {path: '/forget', name: 'Forget', component: () => import('../views/Forget.vue')},

  {path: '/setting', name: 'Setting', component: () => import('../views/Setting.vue')},
  {path: '/setting/account', name: 'Account', component: () => import('../views/Account.vue')},
  {path: '/setting/changePhone', name: 'Phone', component: () => import('../views/ChangePhone.vue')},
  {path: '/setting/changeEmail', name: 'Email', component: () => import('../views/ChangeEmail.vue')},
  {path: '/setting/changePassword', name: 'Password', component: () => import('../views/ChangePassword.vue')},
  // {path: '/space', component: () => import('../views/Space.vue'),meta: {auth: true}}, // auth true
  // {path: '/space/receiving', component: () => import('../views/Receivings.vue'),meta: {auth: true}}, // auth true
  // {path: '/item/:itemid', component: () => import('../views/Item.vue'),meta: {auth: true}}, // auth true
  // {path: '/user/:uuid', component: () => import('../views/User.vue'),meta: {auth: true}}, // auth true
  //
  // {path: '/favourites', component: () => import('../views/Favourite.vue'), meta: {auth: true}},
  // {path: '/chat/:uuid', component: () => import('../views/Chat.vue'), meta: {auth: true}},
  // {path: '/chat', component: () => import('../views/Chat.vue'), meta: {auth: true}},
  // {path: '/orders/:status', component: () => import('../views/Orders.vue'), meta: {auth: true}},
  //
  //
  // {path: '/publish/newpub', component: () => import('../views/PublishNew.vue'), meta: {auth: true}},
  // {path: '/publish', component: () => import('../views/Publish.vue'), meta: {auth: true}},
  // {path: '/publish/:itemid', component: () => import('../views/PublishedItem.vue'),meta: {auth: true}}, // auth true
  // {path: '/publish/modify/:itemid', component: () => import('../views/ItemModify.vue'),meta: {auth: true}}, // auth true
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes,
})
router.beforeEach((to, from, next) => {
  // console.log('from :'+from.path+' to : '+to.path)
  if (to.meta.auth) {
    if (store.state.token === '') {
      next({
        path:'/login',
        query:{redirect:to.fullPath}
      })
    } else {
      next()
    }
  } else {
    next()
  }
})

export default router
