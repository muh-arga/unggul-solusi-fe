import {
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
} from "@chakra-ui/react"



export default function ChakraAlert(props) {
    const { status, message } = props

    return (
      <Alert status={status} variant="solid">
        <AlertIcon />
        <AlertDescription>{message}</AlertDescription>
      </Alert>
    )
}