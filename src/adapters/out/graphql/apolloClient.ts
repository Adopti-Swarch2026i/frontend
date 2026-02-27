import { ApolloClient, InMemoryCache, createHttpLink } from "@apollo/client";
import { setContext } from "@apollo/client/link/context";
import { auth } from "../firebase/firebaseConfig";

const httpLink = createHttpLink({
  uri:
    import.meta.env.VITE_CHAT_GRAPHQL_URL || "http://localhost:8080/graphql",
});

const authLink = setContext(async (_, { headers }) => {
  const user = auth?.currentUser;
  const token = user ? await user.getIdToken() : null;
  return {
    headers: {
      ...(headers as Record<string, string>),
      authorization: token ? `Bearer ${token}` : "",
    },
  };
});

export const apolloClient = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});
