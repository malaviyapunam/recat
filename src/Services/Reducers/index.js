import { combineReducers } from "redux";
import movieReducer from '../Reducers/movieReducers';
import userReducer  from "../Reducers/userreducers";

export const rootReducer = combineReducers({
    movieReducer,
    userReducer
})