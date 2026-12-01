import { createSelector } from "reselect";
const selectCounter=(state)=>state.counter.counter
export const selectIsEven=createSelector(
    [selectCounter],
    (count)=>count%2===0
)