import { Text } from "@chakra-ui/react"

function ToDoCounter({ count }) {
    return (
        <Text textAlign="center" color="gray.600" mt={6} mb={2} fontSize="lg">
            Всего задач: {count}
        </Text>
    )
}

export default ToDoCounter