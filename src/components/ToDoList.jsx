import { useState } from "react"
import { Box, Heading, VStack, Text } from "@chakra-ui/react"
import ToDoItem from "./ToDoItem"
import ToDoForm from "./ToDoForm"
import ToDoCounter from "./ToDoCounter"

function ToDoList(){
    const[todos, setTodos] = useState([])

    const addTask = (userInput) => {
        if (userInput) {
            const newItem = {
                id: Math.random().toString(36),
                task: userInput,
                complete: false
            }
            setTodos([...todos, newItem])
        }
    }

    const deleteTask = (id) => {
        setTodos([...todos.filter((todo) => todo.id !== id)])
    }

    const completeTask = (id) => {
        setTodos([
            ...todos.map((todo) => 
                todo.id === id ? {...todo, complete: !todo.complete} : {...todo})
        ])
    }

    return(
        <Box maxW="md" mx="auto" mt={10} px={4}>
            <Heading as="h1" size="3xl" mb={2} textAlign="center" color="purple.800">
                To-Do List
            </Heading>

            <ToDoCounter count={todos.length} />
            
            <Box mt={12}>
                <ToDoForm addTask={addTask}/>
            </Box>
            
            <VStack spacing={2} mt={10} align="stretch">
                {todos.length === 0 && (
                    <Text textAlign="center" color="gray.500" fontSize="lg">
                        Нет задач
                    </Text>
                )}

                {todos.map((todo) => {
                    return(
                        <ToDoItem
                            todo={todo} 
                            key={todo}
                            completeTask={completeTask}
                            deleteTask={deleteTask}
                        />
                    )
                })}
            </VStack>
        </Box>
    )
} 

export default ToDoList
