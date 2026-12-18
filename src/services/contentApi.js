import { getFaqs, getPosts, getRules, getTeam } from './api.js'
export const loadFaqs = ({ signal }) => getFaqs({ signal })
export const loadPosts = ({ signal }) => getPosts({ signal })
export const loadRules = ({ signal }) => getRules({ signal })
export const loadTeam = ({ signal }) => getTeam({ signal })
