import Form from "../form/Form";
import Input from "../input/Input";
import Button from "../button/Button";
import { todoProps } from "@/types";
import * as actions from "@/actions";

import { FaCheck } from "react-icons/fa";

const ChangeTodo = ({ todo }: { todo: todoProps }) => {
  return (
    <Form action={actions.changeStatus}>
      <Input name="inputId" value={todo.id} type="hidden" />
      <Button
        text={<FaCheck />}
        type="submit"
        actionButton
        bgColor={todo.isCompleted ? `bg-green-500` : `bg-blue-500`}
      ></Button>
    </Form>
  );
};

export default ChangeTodo;
