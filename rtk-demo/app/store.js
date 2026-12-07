const configureStore=require('@reduxjs/toolkit').configureStore;
const { api } = require('../../rtk-query-starter/21_rtk-query/starter-code/src/apiSlice');
const cakeReducer=require('../features/cake/cakeSlice');
const userReducers=require('../features/user/userSlice');
const logger=ReduxLogger.createLogger();
const store=configureStore({
    reducer:{
        cake:cakeReducer,
        user:userReducers,
        [api.reducerPath]:api.reducer,
    },
    middleware:(getDefaultMiddleware)=>[...getDefaultMiddleware(),logger,api.middleware],
})
module.exports=store;