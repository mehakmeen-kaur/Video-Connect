import React from 'react'
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';
import { useParams } from 'react-router-dom';

const Room = () => {
    const {roomId}=useParams()
    const myMeeting=async(element)=>{
    const appID = 275131097;
      const serverSecret = "**************";
      const kitToken =  ZegoUIKitPrebuilt.generateKitTokenForTest(appID, serverSecret,roomId,
        Date.now().toString(),'HDS'
      );

      const zc=ZegoUIKitPrebuilt.create(kitToken)
      zc.joinRoom({
        container:element,
        sharedLinks:[
          {
            name: 'Copy link',
            url:`http://localhost:5173/room/${roomId}`
          },
        ],
        scenario:{
            mode:ZegoUIKitPrebuilt.OneONoneCall,
      },
      showScreenSharingButton:true
      })
    }
  return (
    <div style={{height:'100vh'}}>
        <div ref={myMeeting} style={{width:'100%', height:'100%'}}></div>
    </div>
  )
}

export default Room