import React, { type JSX, useState, useEffect } from "react"
import "./ChatScreen.css"
import { ChatHeader } from "../components/ChatHeader"
import { Messages } from "../components/Messages"
import { Messenger } from "../components/Messenger"

function ChatScreen(): JSX.Element {
  const [messages, setMessage] = useState([])
  useEffect(() => {})
  return (
    <>
      <ChatHeader chatTitle="Live Chat"></ChatHeader>
      <Messages></Messages>

      <Messenger></Messenger>
    </>
  )
}

export default ChatScreen
