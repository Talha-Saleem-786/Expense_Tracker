import { createContext, useReducer} from "react";
import transReducer from "./TransReducer";
import type { ReactNode } from "react";

export interface Transaction {
  amount: number;
  des: string;
}

interface TransactionContextType {
  transactions: Transaction[];
  AddTransaction: (trans: Transaction) => void;
  DeleteTransaction: (index: number) => void;
}

const initialTransaction:Transaction[] = [];

export const transcontext = createContext<TransactionContextType>({
  transactions: [],
  AddTransaction: () => {},
  DeleteTransaction: () => {},
});

export const TransactionProvider:React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(transReducer, initialTransaction);

  function AddTransaction(transObj:Transaction) {
    dispatch({
      type: "ADD",
      payload: {
        amount: transObj.amount,
        des: transObj.des
      }
    });
  }
  function DeleteTransaction(index:number) {
    dispatch({
      type: "DELETE",
      payload: index
    });
  }

  return (
    <transcontext.Provider value={{ transactions: state, AddTransaction, DeleteTransaction }}>
      {children}
    </transcontext.Provider>
  );
};
