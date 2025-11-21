import React from "react"
import { Message } from "./Message"
import { MessageType } from "../models/MessageType"

export const Messages = () => {
  return (
    <>
      <Message messageType={MessageType.Received}></Message>
      <Message messageType={MessageType.Sent}></Message>
      <Message messageType={MessageType.Received}></Message>
      <Message messageType={MessageType.Sent}></Message>
    </>
  )
}
