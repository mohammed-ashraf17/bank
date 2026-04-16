import { Router } from "express";
import * as TS from "./transaction.service.js"
import * as TV from "./transaction.validation.js"
import { authentication } from "../../common/middleware/authentication.js";
import validation from "../../common/middleware/validation.js";



const transactionRouter =Router()

transactionRouter.post("/deposit",authentication,validation(TV.depositSchema),TS.deposit);

transactionRouter.post("/withdraw",authentication,validation(TV.withdrawSchema),TS.withdraw);

transactionRouter.post("/transfer",authentication,validation(TV.transferSchema),TS.transfer);

transactionRouter.get("/summary", authentication,validation(TV.statementSchema),TS.getAccountSummary);

transactionRouter.get("/my", authentication, TS.getTransaction);

transactionRouter.get("/statement", authentication, TS.getStatement);

transactionRouter.get("/:id",authentication,validation(TV.getOneTransactionSchema),TS.getOneTransaction);




export default transactionRouter