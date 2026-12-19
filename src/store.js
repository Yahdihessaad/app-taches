import { legacy_createStore as createStore } from "redux";
import tachereducer from "./reducer";
const store = createStore(tachereducer);
export default store ;