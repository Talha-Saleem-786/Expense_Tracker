import type { Transaction } from "./TransContext";

type Action =
  | { type: "ADD"; payload: Transaction }
  | { type: "DELETE"; payload: number };

const transReducer = (state:Transaction[], action:Action):Transaction[] => {
    switch (action.type) {
        case "ADD": {
            return [action.payload, ...state];
        }
        case "DELETE":
            return state.filter((_, index) => index !== action.payload);
        default: {
            return state;
        }
    }
}
export default transReducer;