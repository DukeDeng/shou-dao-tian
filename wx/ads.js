'use strict';
/* 激励视频广告。
 * 开通流量主、在后台「流量主 → 广告管理」新建激励视频广告位后，把广告位 ID 填到 AD_UNIT_ID。
 * 留空时游戏里不会出现任何看视频的按钮。 */
const AD_UNIT_ID='';

const G=typeof GameGlobal!=='undefined'?GameGlobal:globalThis;
const unitId=AD_UNIT_ID||G.__SDT_AD_TEST__||'';
let ad=null,pending=null;
function finish(ok){const cb=pending;pending=null;if(cb)cb(ok)}
if(unitId&&typeof wx!=='undefined'&&wx.createRewardedVideoAd){
  try{
    ad=wx.createRewardedVideoAd({adUnitId:unitId});
    ad.onError(()=>finish(false));
    ad.onClose(res=>finish(!res||res.isEnded===undefined||!!res.isEnded));
  }catch(e){ad=null}
}
module.exports={
  available(){return !!ad},
  show(cb){
    if(!ad){cb(false);return}
    pending=cb;
    ad.show().catch(()=>ad.load().then(()=>ad.show()).catch(()=>finish(false)));
  }
};
