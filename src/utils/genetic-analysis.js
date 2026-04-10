const mutationCatalog = [
  {
    gene: 'BRCA1',
    mutationCode: 'BRCA1-c.68_69delAG',
    disease: 'Cancer de mama hereditario',
    severity: 'Alta',
    recommendation:
      'Se recomienda valoracion clinica especializada, seguimiento oncologico y confirmacion con un panel genetico validado.',
    keywords: ['BRCA1', '68_69DELAG', '185DELAG'],
  },
  {
    gene: 'BRCA2',
    mutationCode: 'BRCA2-c.5946delT',
    disease: 'Cancer de mama y ovario hereditario',
    severity: 'Alta',
    recommendation:
      'Conviene revisar antecedentes familiares, realizar asesoramiento genetico y valorar medidas preventivas personalizadas.',
    keywords: ['BRCA2', '5946DELT', '6174DELT'],
  },
  {
    gene: 'TP53',
    mutationCode: 'TP53-p.R175H',
    disease: 'Sindrome de Li-Fraumeni',
    severity: 'Alta',
    recommendation:
      'Debe confirmarse el hallazgo en laboratorio acreditado y planificar seguimiento multidisciplinar.',
    keywords: ['TP53', 'R175H', 'LI-FRAUMENI'],
  },
  {
    gene: 'MLH1',
    mutationCode: 'MLH1-c.1852_1854delAAG',
    disease: 'Sindrome de Lynch',
    severity: 'Media',
    recommendation:
      'Se sugiere estudio complementario orientado a predisposicion hereditaria y control digestivo preventivo.',
    keywords: ['MLH1', 'LYNCH', '1852_1854DELAAG'],
  },
]

function normalize(value) {
  return value.toUpperCase().trim()
}

function createResultSummary(matches) {
  if (!matches.length) {
    return 'No se han encontrado coincidencias relevantes en la base de datos interna para las variantes analizadas.'
  }

  return `Se han detectado ${matches.length} coincidencia(s) genetica(s) con posible relevancia clinica.`
}

export function analyzeGeneticSequence({
  sequenceType,
  inputMethod,
  sequenceData,
  referenceSequence,
}) {
  const normalizedSequence = normalize(sequenceData || '')

  const matches = mutationCatalog.filter((mutation) =>
    mutation.keywords.some((keyword) => normalizedSequence.includes(keyword)),
  )

  const detectedMutations = matches.map((match, index) => ({
    id: `${Date.now()}-${index}`,
    gene: match.gene,
    mutationCode: match.mutationCode,
    disease: match.disease,
    severity: match.severity,
    recommendation: match.recommendation,
    comment: `Coincidencia detectada a partir del contenido aportado mediante ${inputMethod.toLowerCase()}.`,
  }))

  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    sequenceType,
    inputMethod,
    sequenceData,
    referenceSequence,
    analysisStatus: 'COMPLETED',
    hasDetectedMutations: detectedMutations.length > 0,
    resultSummary: createResultSummary(detectedMutations),
    observations: detectedMutations.length
      ? 'El resultado es orientativo y debe validarse con una fuente clinica oficial.'
      : 'No se observaron patrones asociados a las mutaciones de referencia cargadas en esta demo.',
    detectedMutations,
  }
}
