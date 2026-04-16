import joi from "joi";
import { GeneralRules } from "../../common/utils/generalRuels.js";

export const depositSchema = {
    body: joi.object({
        amount: joi.number().positive().required()
    }).required()
};

export const withdrawSchema = {
    body: joi.object({
        amount: joi.number().positive().required()
    }).required()
};

export const transferSchema = {
    body: joi.object({
        fromAccountId: GeneralRules.userId.required(),
        toAccountId: GeneralRules.userId.required(),
        amount: joi.number().positive().required()
    }).required()
};

export const getOneTransactionSchema = {
    params: joi.object({
        id: GeneralRules.userId.required()
    }).required()
};

export const statementSchema = {
    query: joi.object({
        from: joi.date().optional(),
        to: joi.date().optional(),
        page: joi.number().min(1).default(1),
        limit: joi.number().min(1).max(50).default(10)
    }).required()
};

export const paginationSchema = {
    query: joi.object({
        page: joi.number().min(1).default(1),
        limit: joi.number().min(1).max(50).default(10)
    })
};

