import { useParams } from 'react-router'
import { findChallenge } from '../../content/practica/retos'
import { ChallengeRunner } from '../../features/practice/ChallengeRunner'
import { MissingContent } from '../not-found/MissingContent'

export function ChallengePage() {
  const { challengeId = '' } = useParams()
  const challenge = findChallenge(challengeId)
  if (!challenge) {
    return <MissingContent title="Este reto no existe" backTo="/practicar" backLabel="Ver los retos" />
  }
  return <ChallengeRunner key={challenge.id} challenge={challenge} />
}
