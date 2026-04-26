import React, { useState } from 'react'
import './Chatbot.css'

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([{ sender: 'bot', text: "Hi there! What's your name?" }])
  const [input, setInput] = useState('')
  const [stage, setStage] = useState(1)
  const [userData, setUserData] = useState({ name: '', email: '', phone: '' })

  const toggleChat = () => {
    setIsOpen(!isOpen)
  }

  const sendMessage = () => {
    if (!input.trim()) return
    const newMessages = [...messages, { sender: 'user', text: input }]
    setMessages(newMessages)
    handleBotFlow(input)
    setInput('')
  }

  const handleBotFlow = (msg) => {
    let botResponse = ''
    const updatedData = { ...userData }

    if (stage === 1) {
      updatedData.name = msg
      botResponse = `Nice to meet you, ${msg}! What's your email?`
      setStage(2)
    } else if (stage === 2) {
      updatedData.email = msg
      botResponse = `Thanks! What's your phone number?`
      setStage(3)
    } else if (stage === 3) {
      updatedData.phone = msg
      botResponse = `Awesome ${updatedData.name}! What would you like to know?`
      setStage(4)
    }

    setUserData(updatedData)
    setMessages(prev => [...prev, { sender: 'bot', text: botResponse }])
  }

  const handleOptionClick = (option) => {
    const responses = {
      'About Us': 'We are a company dedicated to providing the best service. 🚀',
      'Book Appointment': 'You can book an appointment via our website’s booking section. 🗓️',
      'Contact Info': 'Email: support@example.com | Phone: 123-456-7890'
    }

    setMessages(prev => [
      ...prev,
      { sender: 'user', text: option },
      { sender: 'bot', text: responses[option] }
    ])
  }

  return (
    <>
      <div className="chat-toggle" onClick={toggleChat}>💬</div>
      {isOpen && (
        <div className="chat-widget">
          <div className="chat-header">Chat with us</div>
          <div className="chat-body">
            {messages.map((msg, i) => (
              <div key={i} className={msg.sender}>{msg.text}</div>
            ))}

            {stage === 4 && (
              <div className="options">
                {['About Us', 'Book Appointment', 'Contact Info'].map(option => (
                  <button key={option} onClick={() => handleOptionClick(option)}>
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="chat-input">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
              placeholder="Type your message..."
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
    </>
  )
}

export default Chatbot
