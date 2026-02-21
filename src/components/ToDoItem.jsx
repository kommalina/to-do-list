import { HStack, Checkbox, Text, IconButton } from "@chakra-ui/react"
import { AiOutlineClose } from "react-icons/ai"

function ToDoItem({todo, completeTask, deleteTask}){
    return(
        <HStack spacing={3}
            justifyContent="space-between"
            px={3}
            py={4}
            _hover={{ bg: "gray.100", cursor: "pointer" }}
            borderRadius="md"
        >
            <Checkbox
                isChecked={todo.complete} 
                onChange={() => completeTask(todo.id)}
                colorScheme="purple" 
                size="lg"
            >
                <Text
                    ml={3}
                    textDecoration={todo.complete ? "line-through" : "none"}
                    fontSize="xl"
                >
                    {todo.task}
                </Text>
            </Checkbox>

            <IconButton 
                aria-label="Удалить"
                icon={<AiOutlineClose />}
                size="md"
                colorScheme="red"
                onClick={() => deleteTask(todo.id)}
            />
        </HStack>
    )
}

export default ToDoItem