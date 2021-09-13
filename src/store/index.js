import Vue from 'vue'
import Vuex from 'vuex'
import {levels} from "../util/skinTestQuestions";
import {baseUrl,imgPrefixUrl} from "../myConfig";
import {simpleCopy} from "../util/util";

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    token: '',
    username: '',
    nickname: '',
    gender: '',
    birthday:'',
    rank: '',
    status: '',
    uid: '',
    remember: '',
    avatar: '',
    email: '',
    phone:'',
    description: '',
    skinType:'',
  },
  mutations: {
    setToken(state, token) {
      state.token = token
    },
    init(state, data) {
      simpleCopy(data,state)
      window.localStorage.setItem("token", state.token)
    },
    quit(state) {
      state.nickname = ''
      state.username = ''
      state.gender = ''
      state.rank = ''
      state.status = ''
      state.uid = ''
      state.createtime = ''
      state.token = ''
      state.email = ''
      state.phone = ''
      state.gender = '0'
      state.description = ''
      state.skinType = ''
      state.remember = ''
      window.localStorage.removeItem("token")
    },
    setScore(state,scores){
      state.scores = scores
    }
  },
  getters: {
    hasLogin: (state) => {
      state.token = window.localStorage.getItem("token") ? window.localStorage.getItem("token") : ''
      state.remember = window.localStorage.getItem("remember") ? window.localStorage.getItem("remember") : false
      return state.token !== ''
    },
    hasProfile:(state)=>{
      return state.email !== '' && state.gender !== 0
    },
    getScores:(state)=>{
      if (state.scores){
        let nodes = []
        for (let i = 0; i < state.scores.length; i++) {
          for (let j = 0; j < levels[i].length; j++) {
            if (state.scores[i] <= levels[i][j].level){
              nodes[i] = levels[i][j]
              break
            }
          }
        }
        return nodes
      }else{
        return undefined
      }
    },
    getAvatar:(state)=>{
      return baseUrl+imgPrefixUrl+state.avatar
    }
  },


  actions: {},
  modules: {}
})
