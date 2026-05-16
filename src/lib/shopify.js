import { GraphQLClient } from 'graphql-request';

const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN;
const storefrontAccessToken = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN;

if (!domain || !storefrontAccessToken) {
  throw new Error('Shopify domain or Storefront API access token missing from environment variables.');
}

const endpoint = `${domain}/api/2024-01/graphql.json`;

export const shopifyClient = new GraphQLClient(endpoint, {
  headers: {
    'X-Shopify-Storefront-Access-Token': storefrontAccessToken,
    'Content-Type': 'application/json',
  },
});

export const shopifyFetch = async (query, variables = {}) => {
  try {
    const data = await shopifyClient.request(query, variables);
    return { status: 200, body: data };
  } catch (error) {
    console.error('Error fetching from Shopify API:', error);
    return { status: 500, error: 'Error fetching from Shopify API' };
  }
};
