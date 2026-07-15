export interface HashnodePost {
  id: string;
  title: string;
  brief: string;
  slug: string;
  coverImage?: {
    url: string;
  };
  publishedAt: string;
  url: string;
  readTimeInMinutes: number;
}

export async function getHashnodePosts(username: string, limit: number = 6): Promise<HashnodePost[]> {
  const query = `
    query Publication($host: String!) {
      publication(host: $host) {
        posts(first: ${limit}) {
          edges {
            node {
              id
              title
              brief
              slug
              coverImage {
                url
              }
              publishedAt
              url
              readTimeInMinutes
            }
          }
        }
      }
    }
  `;

  try {
    const response = await fetch('https://gql.hashnode.com/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query,
        variables: {
          host: username,
        },
      }),
      next: { revalidate: 3600 }
    });

    if (!response.ok) {
      const text = await response.text();
      console.error('Hashnode API error:', response.status, text.substring(0, 200));
      throw new Error(`Failed to fetch Hashnode posts: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.errors) {
      console.error('GraphQL Errors:', data.errors);
      return [];
    }

    return data.data?.publication?.posts?.edges?.map((edge: any) => edge.node) || [];
  } catch (error) {
    console.error('Error fetching Hashnode posts:', error);
    return [];
  }
}
