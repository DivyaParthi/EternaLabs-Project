import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Token = {
  name: string;
  symbol: string;
  price: number;
};

type TokensState = {
  tokens: Token[];
};

const initialState: TokensState = {
  tokens: [],
};

const tokensSlice = createSlice({
  name: "tokens",
  initialState,
  reducers: {
    setTokens(state, action: PayloadAction<Token[]>) {
      state.tokens = action.payload;
    },
    updateTokenPrice(
      state,
      action: PayloadAction<{ symbol: string; price: number }>
    ) {
      const token = state.tokens.find(
        (t) => t.symbol === action.payload.symbol
      );
      if (token) {
        token.price = action.payload.price;
      }
    },
  },
});

export const { setTokens, updateTokenPrice } = tokensSlice.actions;
export default tokensSlice.reducer;


