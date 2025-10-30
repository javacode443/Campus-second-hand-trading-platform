// pages/edit/edit.js
const {
detail,
option,
update,
add,
list,
follow,
faceMatch,
session,
rubbish,
baiduIdentify
} = require("../../api/index.js")

const des = require('../../utils/des.js')
const utils = require("../../utils/index.js")

Page({

/**
* 页面的初始数据
*/
data: {
    imgIcon: "../../static/upload.png",
editStatus: false,
baseURL:'',
sessionReadArr:[],

detailList: null,
id: "",
cross:"",
ruleForm:{},
userid:getApp().globalData.userInfo.id,
userInfo:getApp().globalData.userInfo,
ro:{
},

zhanghao:"",
shangpinbiaoti:"",
    shangpinchengseList:"全新,轻微使用痕迹,明显使用痕迹".split(','),
    shangpinchengseIndex:null,
pinpai:"",
    shangpinleixingList:"${column.customize}".split(','),
    shangpinleixingIndex:null,
shangpintupian:"",
storeupnum: '0',
price: '0',
onelimittimes: '0',
alllimittimes: '1',
},


/**
* 生命周期函数--监听页面加载
*/
async onLoad(options) {
let userid
if (options.id) {
this.setData({
editStatus: true
})


}
if(!this.data.userid){
let nowTable = wx.getStorageSync("nowTable");
const res = await session(nowTable)
getApp().globalData.userInfo=res?.data
userid = res?.data.id
}
let baseURL =wx.getStorageSync('baseURL') + '/'
const id = getApp().globalData.detailId
this.setData({
userid,
refid:id,
baseURL
})
//人脸识别
this.setData({
    shangpinchengseList:  "全新,轻微使用痕迹,明显使用痕迹".split(',')
})

const shangpinleixingres = await option('shangpinleixing/leixing')
    shangpinleixingres.data.unshift('请选择商品类型')
this.setData({
    shangpinleixingList: shangpinleixingres.data
})


let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');

for (var o in obj){

if(o=='zhanghao'){
            this.setData({
                            zhanghao: obj[o],
        })
        ro.zhanghao = true;
    continue;
}else{
    }


if(o=='shangpinbiaoti'){
            this.setData({
                            shangpinbiaoti: obj[o],
        })
        ro.shangpinbiaoti = true;
    continue;
}else{
    }


if(o=='shangpinchengse'){
            this.setData({
                            shangpinchengse: obj[o],
        })
        ro.shangpinchengse = true;
    continue;
}else{
    }


if(o=='pinpai'){
            this.setData({
                            pinpai: obj[o],
        })
        ro.pinpai = true;
    continue;
}else{
    }


if(o=='shangpinleixing'){
            this.setData({
                            shangpinleixing: obj[o],
        })
        ro.shangpinleixing = true;
    continue;
}else{
    }


if(o=='shangpintupian'){
            this.setData({
                shangpintupianPath :baseURL+ obj[o].split(",")[0],
        })

        ro.shangpintupian = true;
    continue;
}else{
    }


if(o=='shangpinxiangqing'){
            this.setData({
                            shangpinxiangqing: obj[o],
        })
        ro.shangpinxiangqing = true;
    continue;
}else{
    }


if(o=='storeupnum'){
            this.setData({
                            storeupnum: obj[o],
        })
        ro.storeupnum = true;
    continue;
}else{
    }


if(o=='price'){
            this.setData({
                            price: obj[o],
        })
        ro.price = true;
    continue;
}else{
    }


if(o=='onelimittimes'){
            this.setData({
                            onelimittimes: obj[o],
        })
        ro.onelimittimes = true;
    continue;
}else{
    }


if(o=='alllimittimes'){
            this.setData({
                            alllimittimes: obj[o],
        })
        ro.alllimittimes = true;
    continue;
}else{
    }

}
let  statusColumnName=wx.getStorageSync('statusColumnName');
statusColumnName=statusColumnName.replace('[',"").replace(']',"");
this.setData({
ro,
cross:options?.cross,
statusColumnName
})
}

if(id){
// 如果上一级页面传递了id，获取改id数据信息
const   data=getApp().globalData.detailList
const  def_3= null  ;
this.data.shangpinchengseList.map((v, index) => {
    if (v == data.shangpinchengse|| (v == def_3 && def_3 !=null)) {
        this.setData({
                shangpinchengseIndex: index,
                shangpinchengse: v
        })
    }else if (this.data.shangpinchengseList.length == 1) {
        this.setData({
                shangpinchengseIndex: 0,
                shangpinchengse: v,
                shangpinchengseList:[def_3]
        })
    }
})


    shangpinleixingres.data.map((item, index) => {
    if (item == data.shangpinleixing) {
        this.setData({
                shangpinleixingIndex: index,
                shangpinleixing: item
        })
                                                                                                                                                                                                                                        }else if (this.data.shangpinleixingList.length == 1) {
        this.setData({
                shangpinleixingIndex: 0,
                shangpinleixing: v
        })
    }
})




const url = wx.getStorageSync("baseURL") + "/"
const detailList = data
let  objtemp= {
detailList,
        zhanghao: data.zhanghao,
        shangpinbiaoti: data.shangpinbiaoti,
        pinpai: data.pinpai,
        shangpintupian:data?.shangpintupian?.split(',')[0],
        shangpintupianPath:baseURL+data?.shangpintupian?.split(',')[0],
        shangpinxiangqing: data.shangpinxiangqing,
        storeupnum: '0',

        price: '0',

        onelimittimes: '0',

        alllimittimes: '1',

}
this.data.editStatus? getApp().globalData.editorContent=data.shangpinxiangqing:""
this.setData(objtemp);

//ss读取
        let h = this.data
        let c = this.data
this.setData({
});

}else {
this.setData({
})
}



// ss读取
let sessionReadArr=[]
let zhanghao= getApp().globalData.userInfo.zhanghao
ro.zhanghao=true
this.setData({
        zhanghao,
})
sessionReadArr.push('zhanghao')

this.setData({
cross:options?.cross,
ro,
id,
sessionReadArr

})



},

getUUID () {
return new Date().getTime();
},
onUnload: function () {
console.log('页面被卸载，执行销毁操作');
},
onShow() {











},





























async shangpinchengseChange(e) {
const selectedIndex = e.detail.value;
let  shangpinchengse=this.data.shangpinchengseList[selectedIndex]
this.setData({
    shangpinchengseIndex: selectedIndex,
    shangpinchengse
});
},
















async shangpinleixingChange(e) {
const selectedIndex = e.detail.value;
let  shangpinleixing=this.data.shangpinleixingList[selectedIndex]
this.setData({
    shangpinleixingIndex: selectedIndex,
    shangpinleixing
});
},








uploadshangpintupian() {
wx.chooseImage({
count: 1,
sizeType: ['compressed'],
sourceType: ['album', 'camera'],
success: async (res) => {
const tempFilePaths = res.tempFilePaths;
// 本地临时图片的路径
this.setData({
        shangpintupianPath: tempFilePaths[0]
})
let _this = this;
// 上传网络图片
const baseURL = wx.getStorageSync('baseURL')
wx.uploadFile({
    url: `${baseURL}/file/upload`,
    filePath: res.tempFilePaths[0],
    name: 'file',
    header: {
        'Token': wx.getStorageSync('token')
    },
    success: (uploadFileRes) => {
        let result = JSON.parse(uploadFileRes.data);
        // result.file是上传成功为网络图片的名称
        if (result.code == 0) {
                        this.setData({
                    shangpintupian: 'file/' + result.file
            })
        } else {
            wx.showToast({
                title: result.msg,
                icon: 'none',
                duration: 2000
            });
        }
    }
})

this.setData({
    face: tempFilePaths[0]
});

}
})
},














































async submit() {
let that = this
var query = wx.createSelectorQuery();


















const baseURL = wx.getStorageSync('baseURL') + "/"
const regex = new RegExp(baseURL, "g");
const obj={
zhanghao: this.data. zhanghao,
shangpinbiaoti: this.data. shangpinbiaoti,
shangpinchengse: this.data. shangpinchengse,
pinpai: this.data. pinpai,
shangpinleixing: this.data. shangpinleixing,
shangpintupian:this.data.shangpintupian?.replace(regex, ""),
shangpinxiangqing: getApp().globalData.editorContent,
storeupnum: this.data. storeupnum,
price: this.data. price,
onelimittimes: this.data. onelimittimes,
alllimittimes: this.data. alllimittimes,
}
const detailId= getApp().globalData.detailId
const tableName= `shangpinxinxi`

//跨表计算判断
var obj2;
var  ruleForm=obj
obj2 = ruleForm
this.data.refid==""? ruleForm['refid']= getApp().globalData.detailId:""
ruleForm['userid']=getApp().globalData.userInfo.id
var userInfo=getApp().globalData.userInfo


const sessionReadArr=this.data.sessionReadArr
const phonePattern = /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
const mobilePattern = /^(?:\+?86)?1[3-9]\d{9}$/;
const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const idPattern = /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[1-2]\d|3[0-1])\d{3}[\dxX]$/;
const urlPattern = /^(http|https):\/\/[\w\-]+(\.[\w\-]+)+[/#?]?.*$/;
























if(this.data.shangpinchengseList[this.data.shangpinchengseIndex]==undefined ){
wx.showToast({
icon: "none",
title: `商品成色不能为空`,
})
return
}


















if(this.data.shangpinleixingList[this.data.shangpinleixingIndex]==undefined ){
wx.showToast({
icon: "none",
title: `商品类型不能为空`,
})
return
}






















let shangpinxiangqing=  getApp().globalData.editorContent
ruleForm['shangpinxiangqing']=getApp().globalData.editorContent
if(shangpinxiangqing==='' ){
wx.showToast({
icon: "none",
title: `商品详情不能为空`,
})
return
}







































//更新跨表属性
var crossuserid;
var crossrefid;
var crossoptnum;

if(this.data.cross) {
wx.setStorageSync('crossCleanType', true);
var statusColumnName = wx.getStorageSync('statusColumnName');
var statusColumnValue = wx.getStorageSync('statusColumnValue');
if (statusColumnName != '') {
obj2 = wx.getStorageSync('crossObj');
if (!statusColumnName.startsWith("[")) {
for (var o in obj2) {
if (statusColumnName.includes(o)){
    obj2[o] = statusColumnValue;
}

}
var table = wx.getStorageSync('crossTable');
await update(table, obj2)
} else {

crossuserid =getApp().globalData.userInfo.id
crossrefid =  this.data.id
crossoptnum = wx.getStorageSync('statusColumnName');
crossoptnum = crossoptnum.replace(/\[/, "").replace(/\]/, "");
}
}
}
this.data.cross ? (crossrefid = this.data.id, crossuserid =this.data.userid) : ""

if(crossrefid && crossuserid) {
ruleForm['crossuserid'] = this.data.userid
ruleForm['crossrefid'] =this.data.id

this.setData({
ruleForm
})
let params = {
page: 1,
limit: 10,
crossuserid: crossuserid,
crossrefid: crossrefid,
}
const tips = wx.getStorageSync('tips')
let corssRes = await list(`shangpinxinxi`, params)
crossoptnum = wx.getStorageSync('statusColumnName');
crossoptnum = crossoptnum.match(/\d+/g);
if (corssRes.data.total >= parseInt(crossoptnum)) {
wx.showToast({
icon: "none",
title: tips,
})
wx.removeStorageSync('crossCleanType');
return ;
}
else {


//跨表计算












if (ruleForm.id ) {
await update(`shangpinxinxi`, ruleForm)
}
else {
await add(`shangpinxinxi`, ruleForm)
}
}


}
else {


//跨表计算
if (ruleForm.id || this.data.editStatus) {
this.data.editStatus?ruleForm['id']= getApp().globalData.detailId:""
await update(`shangpinxinxi`, ruleForm)
}
else {
await add(`shangpinxinxi`, ruleForm)
}
}
getApp().globalData.editorContent=''
wx.showToast({
title: '提交成功',
icon: "none"
})
const preId = getApp().globalData.detailId

if(table){
let res = await detail(table, preId)
if(res.code==0){
getApp().globalData.detailList = res.data
}

}



wx.navigateBack({
delta: 1,
complete: () => {
// 触发事件通知，传递需要更新的数据
const pages = getCurrentPages();
if (pages.length >= 1) {
const prePage = pages[pages.length - 1];
prePage.onLoad(); //
}
}
})













},
onHide() {

},

/**
* 生命周期函数--监听页面卸载
*/
onUnload() {

},


/**
* 页面相关事件处理函数--监听用户下拉动作
*/
onPullDownRefresh() {

},

/**
* 页面上拉触底事件的处理函数
*/
onReachBottom() {

},

/**
* 用户点击右上角分享
*/
onShareAppMessage() {

}
})