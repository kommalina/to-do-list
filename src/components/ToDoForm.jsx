import { useState } from "react"
import { Input, Button, HStack } from "@chakra-ui/react"

function ToDoForm({addTask}){
    const[userInput, setUserInput] = useState("")

    const handleChange = (event) => {
        setUserInput(event.currentTarget.value)
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        addTask(userInput)
        setUserInput("")
    }

    const handleKeyPress = (event) => {
        if(event.key === "Enter"){
            handleSubmit(event)
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <HStack spacing={3}>
                <Input 
                    flex="1"
                    value={userInput}
                    type="text"
                    size="lg"
                    onChange={handleChange}
                    onKeyDown={handleKeyPress}
                    placeholder="Введите новую задачу..."
                />
                <Button colorScheme="purple" size="lg" px={8} type="submit">
                    Добавить
                </Button>
            </ HStack>
        </form>
    )
}

export default ToDoForm