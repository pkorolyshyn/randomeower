# Third-party services and content

Randomeower combines original open-source code with data and services supplied
by third parties. Those two categories are licensed separately.

## What the MIT license covers

The repository's [MIT license](LICENSE) applies to original Randomeower source
code and accompanying project documentation. It does not grant any right to:

- data, images, reviews, ratings, search results, or other content returned by
  an external API;
- third-party names, logos, trademarks, or brand assets;
- API keys, access tokens, accounts, quotas, or commercial API rights; or
- artwork and other assets credited to a third-party creator unless that asset
  carries an explicit license of its own.

Each provider and creator retains its rights. Their current terms apply in
addition to the MIT license whenever their service or material is used.

## Hosted API policy

The API deployed at `https://randomewer-backend.vercel.app/api` exists to serve
the official Randomeower website. It is an application backend, not a public
developer API.

Reasonable requests made through the official website, or through a local copy
of the Randomeower frontend for personal development and evaluation, are
permitted. The following uses of the hosted API are not permitted without prior
written authorization:

- integrating an endpoint into another website, application, bot, dataset, or
  service;
- automated or bulk collection, scraping, indexing, or archiving of responses;
- proxying, republishing, reselling, sublicensing, or otherwise redistributing
  an endpoint or its responses;
- commercial or revenue-generating use, including paid products,
  advertising-supported or affiliate-supported products, and services offered
  to clients; or
- bypassing access controls, rate limits, provider quotas, or other safeguards.

Provider terms may prohibit a use even if Randomeower were to authorize it.
Nothing in this hosted-service policy restricts the rights granted to the
original source code under MIT: anyone may self-host that code, but must use
their own credentials and independently satisfy every applicable provider
agreement.

## Providers

A self-hosted API uses the operator's own provider accounts. Credentials from
the hosted Randomeower service are not distributed and may not be reused.

| Feature             | Provider                                                                                |
| ------------------- | --------------------------------------------------------------------------------------- |
| Movies and TV shows | [TMDB](https://www.themoviedb.org/)                                                     |
| Games               | [IGDB](https://www.igdb.com/)                                                           |
| Restaurants         | [Tripadvisor Content API](https://tripadvisor-content-api.readme.io/reference/overview) |
| Website discovery   | [Google Programmable Search](https://developers.google.com/custom-search/v1/overview)   |
| Contact form        | [Zoho Mail](https://www.zoho.com/mail/help/zoho-smtp.html)                              |
| Hosted images       | [Cloudinary](https://cloudinary.com/)                                                   |

Provider terms change independently of this project and remain authoritative.
