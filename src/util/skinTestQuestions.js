export let questions =[
  {
    question:"Q1.在洗完脸后，不要使用任何护肤品，过2-3小时，在明亮的光线下照镜子，你的额头和脸颊会：",
    answers:["A.非常粗糙，出现皮屑，或肤色苍白","B.皮肤紧绷","C.皮肤很水润，在灯光下没有反射","D.在灯光下会有反射光"]
  },{
    question:"Q2.在自己以往的照片中，你的皮肤看起来油光发亮",
    answers:["A.从不，或你从未注意","B.偶尔","C.经常","D.一直如此"]
  },{
    question:"Q3.在使用粉底但不用散粉/粉饼后2-3小时，你的粉底会：",
    answers:["A.在皱纹处起屑或层片状","B.平滑","C.有光泽","D.形成条痕并有光泽","E.我不用粉底"]
  },{
    question:"Q4.身处干燥的环境中，如果不用保湿产品或防晒产品，你的面部皮肤会：",
    answers:["A.感觉很干或干裂","B.感觉很紧绷","C.感觉很正常","D.看起来有光亮，或我从来没有感觉到我需要保湿霜","E.我不知道"]
  }
]

export let reports = [
  {
    question:"你是猪吗",
    results:[
      {a:"像猪一样飞翔。"},
      {b:"安心睡吧。"},
    ]
  },{
    question:"你胖吗",
    results:[
      {a:"要记得减肥啦。"},
      {b:"加油多吃饭。"},
    ]
  },
]

let answers = [0,1]
for (let j = 0; j < answers.length; j++) {
  console.log(reports[j].results[answers[j]])
}

