import React from "react"
import "./Message.css"

import { MessageType } from "../models/MessageType"

interface SentMessage {
  messageType: MessageType.Sent
}

interface ReceivedMessage {
  messageType: MessageType.Received
}

type MessageProps = SentMessage | ReceivedMessage

export const Message = ({ messageType }: MessageProps) => {
  switch (messageType) {
    case MessageType.Received:
      return (
        <div className="received">
          <div className="icon"></div>
          <div className="message">
            Hello and thank you for visiting MDBootstrap. Please click the video
            below.
          </div>
        </div>
      )

    case MessageType.Sent:
      return (
        <div className="sent">
          <div className="message">Thank you, I really like your product.</div>
          <div className="icon"></div>
        </div>
      )

    default:
      return null
  }
}
