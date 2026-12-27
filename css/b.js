import dayjs from "dayjs";
import {PI,add,multiply} from "./a.js";

const ADD = add(2,3);
const MULTI = multiply(5,4);
const OrderDate = dayjs().format("YYYY-MM-DD HH:mm");
console.log ({ADD,MULTI,OrderDate});
