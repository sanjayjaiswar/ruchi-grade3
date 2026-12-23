import type { LessonStep } from '../curriculum.types';

export type StudentWorkSupport = {
  answer: string;
  teacherLookFor: string;
};

export type InfoRow = {
  label: string;
  value: string;
};

export type ArrayDecompositionLessonModel = {
  title: string;
  totalGroups: number;
  groupSize: number;
  firstPart: number;
  secondPart: number;
  context: string;
  equation: string;
  teacherPrompt: string;
};

export type SourceVisualFacts = {
  groupCount: number;
  groupSize: number;
  rowCount: number;
  columnCount: number;
  tapePartCount: number;
  tapePartLabel: string;
  tapeWholeLabel: string;
  tapeCaption: string;
};

export type SourceWorkspaceModel = {
  problemNumber: number;
  kind: 'problem1-guided' | 'blank-array-tape' | 'blank-workspace';
  arrayPrompt: string;
  equationTemplate?: string;
  tapePartCount?: number;
  firstUnitItemCount?: number;
  tapePrompt?: string;
  lowerLabelPrompt?: string;
};

export type LessonAnimationModel = {
  kind:
    | 'equal-groups'
    | 'array'
    | 'tape-diagram'
    | 'number-line'
    | 'clock'
    | 'measurement'
    | 'area-model'
    | 'fraction-strip'
    | 'graph'
    | 'geometry';
  title: string;
  context: string;
  equation: string;
  teacherPrompt: string;
  /**
   * A source-authored concept model rendered by the shared visual workspace.
   * Use this when the lesson needs more than the legacy single-track animation
   * (for example a stopwatch plus timeline, a scale plus tape diagram, or a
   * physical measurement tool plus a vertical rounding line).
   */
  conceptVisual?: ProblemVisualSpec;
  groupCount?: number;
  groupSize?: number;
  rowCount?: number;
  columnCount?: number;
  tapePartCount?: number;
  tapePartLabel?: string;
  tapeWholeLabel?: string;
  firstPart?: number;
  secondPart?: number;
  commutativeTurn?: {
    rows: number;
    columns: number;
    total: number;
    rowEquation: string;
    columnEquation: string;
    factsFilled: number;
    factsLeft: number;
  };
  distributiveBuild?: {
    unitValue: number;
    knownGroups: number;
    extraGroups: number;
    knownFact: string;
    additionFact: string;
    targetFact: string;
    commutedFact: string;
    divisionBond?: {
      whole: number;
      divisor: number;
      firstPart: number;
      secondPart: number;
      firstQuotient: number;
      secondQuotient: number;
      totalQuotient: number;
    };
  };
  countByMakeTen?: {
    unit: number;
    values: number[];
    examples: Array<{
      start: number;
      bridgePart: number;
      leftoverPart: number;
      result: number;
    }>;
  };
  parenthesesCompare?: {
    baseExpression: string;
    cases: Array<{
      label: string;
      grouped: string;
      firstStep: string;
      result: string;
      note: string;
    }>;
  };
  associativeBuild?: {
    sourceExpression: string;
    factorization: string;
    regroupedExpression: string;
    innerFact: string;
    finalFact: string;
    groups: number;
    groupLabel: string;
    alternateFact: string;
  };
  unknownCases?: Array<{
    label: string;
    whole: string;
    known: string;
    unknown: string;
    equation: string;
    solution: string;
  }>;
  numberLineLabels?: string[];
  numberLineJumps?: string[];
  timeLineModel?: {
    ariaLabel: string;
    startLabel: string;
    endLabel: string;
    segments: Array<{
      from: string;
      to: string;
      minutes: number;
      label: string;
      unit: 'seconds' | 'minutes';
      emphasis?: 'benchmark' | 'ones' | 'unknown';
    }>;
    unknownCases?: Array<{
      label: string;
      known: string;
      unknown: string;
      equation: string;
    }>;
  };
  containerScaleModel?: {
    capacityLabel: string;
    intervalLabel: string;
    ticks: Array<{
      value: string;
      major?: boolean;
    }>;
  };
  numberLineExamples?: Array<{
    label: string;
    lower: string;
    halfway: string;
    upper: string;
    target: string;
    rounded: string;
    targetPosition: number;
    direction: 'up' | 'down';
    distance: string;
  }>;
  estimateComparison?: {
    expression: string;
    actual: number | string;
    strategies: Array<{
      label: string;
      expression?: string;
      actual?: number | string;
      roundedExpression: string;
      estimate: number;
      error: number;
      movement?: string;
      best?: boolean;
    }>;
  };
  measurementChecks?: {
    steps: string[];
    rows: Array<{
      label: string;
      measured: string;
      rounded: string;
      estimate: string;
      exact: string;
      gap: string;
    }>;
  };
  placeValueAddition?: PlaceValueAdditionModel;
  placeValueSubtraction?: PlaceValueSubtractionModel;
  clockLabels?: string[];
  measurementTicks?: string[];
  springScaleModels?: Array<{
    label: string;
    intervalLabel: string;
    ticks: string[];
    pointerIndex: number;
    reading: string;
  }>;
  areaRows?: number;
  areaColumns?: number;
  fractionPartCount?: number;
  fractionShadedCount?: number;
  graphBars?: { label: string; value: number }[];
  geometryLabels?: string[];
  conceptSteps?: Array<{
    label: string;
    action: string;
    result: string;
  }>;
  focus: string[];
};

export type PlaceValueAdditionModel = {
  unit: string;
  columns: string[];
  addends: Array<{
    label: string;
    digits: number[];
  }>;
  resultDigits: string[];
  regroupings: Array<{
    fromColumn: number;
    toColumn: number;
    label: string;
  }>;
  result: string;
};

export type PlaceValueSubtractionModel = {
  unit: string;
  columns: string[];
  minuendLabel: string;
  subtrahendLabel: string;
  beforeDigits: number[];
  afterDigits: number[];
  subtrahendDigits: number[];
  resultDigits: string[];
  decompositions: Array<{
    fromColumn: number;
    toColumn: number;
    label: string;
  }>;
  result: string;
};

export type ProblemSetAnimationType =
  | 'grouping-by-size'
  | 'equal-sharing'
  | 'tape-split'
  | 'fact-match'
  | 'array-model'
  | 'area-models'
  | 'pattern-block-cover'
  | 'floor-plan-model'
  | 'decompose-array'
  | 'two-step-model'
  | 'fraction-strip-model'
  | 'number-line-model'
  | 'fraction-concrete-model'
  | 'paper-partition-model'
  | 'clock-model'
  | 'data-display-model';

export type ProblemSetBlankVisualType =
  | 'object-bank'
  | 'equal-containers'
  | 'fact-match'
  | 'tape-diagram'
  | 'bar-units'
  | 'share-tape'
  | 'array-template'
  | 'area-models-template'
  | 'pattern-block-cover-template'
  | 'floor-plan-template'
  | 'equation-workspace'
  | 'fraction-strip-template'
  | 'number-line-template'
  | 'fraction-concrete-template'
  | 'paper-partition-template'
  | 'clock-workspace'
  | 'data-table-template'
  | 'tally-picture-graph-template'
  | 'vertical-tape-display-template'
  | 'bar-graph-template'
  | 'ruler-template'
  | 'line-plot-template'
  | 'open-workspace';

export type DataDisplayPoint = {
  label: string;
  value?: number;
  valueLabel?: string;
};

export type ProblemSetDataDisplay = {
  kind: 'tally-picture' | 'vertical-tape' | 'bar-graph' | 'ruler' | 'line-plot' | 'picture-graph' | 'data-table';
  title: string;
  axisLabel?: string;
  keyLabel?: string;
  scaleLabel?: string;
  categories?: string[];
  values?: DataDisplayPoint[];
  ticks?: string[];
  maxValue?: number;
  interval?: number;
  unitSize?: number;
  showBlankValues?: boolean;
  sourceData?: string[];
  sourceDataRows?: string[][];
  rows?: string[][];
  columns?: string[];
  note?: string;
};

export type ProblemSetFactMatch = {
  dividend: number;
  divisor: number;
  quotient: number;
};

export type ProblemSetRelatedFact = {
  label: string;
  targetFact: string;
  totalGroups: number;
  groupSize: number;
  firstPart: number;
  secondPart: number;
  knownFact: string;
  extraFact: string;
  blankEquation: string;
  solvedEquation: string;
  product: number;
};

export type ProblemSetRelatedFactMatch = {
  expression: string;
  fact: string;
  product: number;
};

export type ProblemSetFractionModel = {
  label: string;
  numerator: number;
  denominator: number;
};

export type ProblemSetNumberLineModel = {
  label: string;
  denominator: number;
  startLabel?: string;
  endLabel?: string;
  tickLabels?: string[];
  targetNumerators?: number[];
  roundedNumerators?: number[];
  orientation?: 'horizontal' | 'vertical';
  targetMarker?: {
    label: string;
    position: number;
  };
};

export type ProblemSetPaperPartitionModel = {
  title: string;
  denominator: number;
  paperSpacesPerUnit: number;
  stripLabel: string;
  challengeUnits: string[];
  steps: string[];
};

export type ProblemSetConcreteFractionItem = {
  label: string;
  numerator?: number;
  denominator?: number;
  blankNumerator?: number;
  blankDenominator?: number;
  lineCount?: number;
  blankLineCount?: number;
  unitName?: string;
};

export type ProblemSetConcreteFractionModel = {
  kind: 'beaker-set' | 'string-cheese-bars' | 'partition-rectangles' | 'paper-sheets' | 'measured-strip';
  title: string;
  prompt: string;
  items?: ProblemSetConcreteFractionItem[];
  totalLength?: number;
  pieceLength?: number;
  unit?: string;
  notice?: string;
};

export type ProblemSetAreaModel = {
  label: string;
  rows: number;
  columns: number;
  unitLabel?: string;
  total?: number;
};

export type ProblemSetPatternBlockCover = {
  unit: 'triangle' | 'rhombus' | 'trapezoid' | 'square';
  targets: Array<{
    label: string;
    shape: 'parallelogram' | 'hexagon' | 'rectangle';
    count: number;
  }>;
};

export type ProblemSetRoomArea = {
  label: string;
  area: number;
};

export type ProblemVisualFloorPlanSection = {
  kind: 'floor-plan';
  label?: string;
  widthUnits: number;
  heightUnits: number;
  rooms: Array<{
    label: string;
    x: number;
    y: number;
    width: number;
    height: number;
    area?: number;
    lengthLabel?: string;
    widthLabel?: string;
    tone?: 'given' | 'target' | 'answer' | 'unknown';
  }>;
  caption?: string;
};

export type ProblemVisualLinePlotSection = {
  kind: 'line-plot';
  label?: string;
  values: Array<{
    label: string;
    value?: number;
    correctValue?: number;
    valueLabel?: string;
    target?: boolean;
  }>;
  axisLabel?: string;
  keyLabel?: string;
  showBlankValues?: boolean;
  selectableValues?: boolean;
  caption?: string;
};

export type ProblemVisualDataChartSection = {
  kind: 'data-chart';
  chart: 'bar' | 'picture' | 'tally';
  label?: string;
  values: Array<{
    label: string;
    value?: number;
    valueLabel?: string;
    target?: boolean;
  }>;
  maxValue?: number;
  axisTicks?: number[];
  /** Solved graph: make every scale interval a visible segment. */
  segmentByUnit?: boolean;
  unitSize?: number;
  scaleLabel?: string;
  keyLabel?: string;
  showBlankValues?: boolean;
  caption?: string;
};

export type ProblemVisualGeometryDiagramSection = {
  kind: 'geometry-diagram';
  label?: string;
  sketchOverlay?: boolean;
  diagram: 'rectangle' | 'polygon' | 'perimeter' | 'circle-string' | 'robot' | 'one-half' | 'composite';
  shapes: Array<{
    label: string;
    shape: 'rectangle' | 'square' | 'circle' | 'polygon' | 'l-shape' | 'interlock-left' | 'interlock-right' | 'step-shape' | 'notch-shape' | 'cross-l-shape' | 'pedestal-shape' | 'd-shape' | 'pacman' | 'triangle' | 'right-triangle' | 'parallelogram' | 'trapezoid' | 'rhombus' | 'kite' | 'pentagon' | 'arrow-pentagon' | 'concave-hexagon' | 'concave-quadrilateral' | 'hexagon' | 'octagon' | 'star';
    x: number;
    y: number;
    width: number;
    height: number;
    sideLabels?: string[];
    valueLabel?: string;
    tone?: 'given' | 'target' | 'answer' | 'unknown';
  }>;
  shapeAnswers?: string[][];
  caption?: string;
  captionAnswers?: string[];
};

export type ProblemVisualArraySection = {
  kind: 'array';
  unitModel?: 'square-unit' | 'ten-rod';
  /** Solved array: build one full row at a time or deal across rows evenly. */
  teachingBuild?: 'rows' | 'share';
  label?: string;
  labelAnswers?: string[];
  rows: number;
  columns: number;
  item: 'dot' | 'butterfly' | 'circle' | 'glass' | 'square' | 'pattern' | 'triangle' | 'block';
  glyph?: string;
  mode?: 'blank' | 'solved';
  placeholder?: string;
  rowLabels?: string[];
  splitAfterRows?: number;
  splitAfterColumns?: number;
  shadeBeforeRows?: number;
  shadeBeforeColumns?: number;
  shadeAfterRows?: number;
  shadeAfterColumns?: number;
  outlineAfterColumns?: number;
  groupEveryColumns?: number;
  selectableCells?: boolean;
  caption?: string;
  captionAnswers?: string[];
};

export type ProblemVisualPlaceValueBlocksSection = {
  kind: 'place-value-blocks';
  label?: string;
  hundreds: number;
  tens: number;
  ones: number;
  caption?: string;
};

export type ProblemVisualRelatedFactsSection = {
  kind: 'related-facts';
  label?: string;
  rows: Array<{
    left: string;
    right: string;
  }>;
};

export type ProblemVisualTapeSection = {
  kind: 'tape';
  label?: string;
  totalLabel: string;
  hideTotalLabel?: boolean;
  topParts?: Array<{
    label: string;
    sublabel?: string;
    startPart: number;
    partCount?: number;
  }>;
  parts: Array<{
    label: string;
    sublabel?: string;
    emphasize?: boolean;
    muted?: boolean;
    weight?: number;
  }>;
  partAnswers?: string[][];
  braces?: Array<{
    label: string;
    boxLabel?: string;
    startPart: number;
    partCount: number;
  }>;
  braceAnswers?: string[][];
  equations?: string[];
  equationAnswers?: string[][];
  caption?: string;
  captionAnswers?: string[];
};

export type ProblemVisualNumberBondSection = {
  kind: 'number-bond';
  label?: string;
  whole: string;
  parts: Array<{
    label: string;
    sublabel?: string;
  }>;
  partAnswers?: string[][];
  equations?: string[];
  equationAnswers?: string[][];
  caption?: string;
};

export type ProblemVisualFractionStripSection = {
  kind: 'fraction-strip';
  label?: string;
  wholeLabel: string;
  numerator: number;
  denominator: number;
  unitLabel?: string;
  caption?: string;
  showGivenShading?: boolean;
  selectableParts?: boolean;
  correctSelectedParts?: number;
};

export type ProblemVisualEquationsSection = {
  kind: 'equations';
  label?: string;
  lines: string[];
  lineAnswers?: string[][];
};

export type ProblemVisualSolutionPartsSection = {
  kind: 'solution-parts';
  label?: string;
  parts: Array<{
    label: string;
    prompt: string;
    equation: string;
    answer: string;
    promptAnswers?: string[];
    equationAnswers?: string[];
  }>;
};

export type ProblemVisualDataTableSection = {
  kind: 'data-table';
  label?: string;
  variant?: 'standard' | 'place-value-chart' | 'hundred-chart';
  columns: string[];
  rows: string[][];
  cellAnswers?: string[][][];
  drawingCellKeys?: string[];
  selectableCells?: boolean;
  correctCellKeys?: string[];
  showCorrectSelections?: boolean;
  toneCellKeys?: {
    red?: string[];
    green?: string[];
    blue?: string[];
  };
};

export type ProblemVisualExpressionMatchSection = {
  kind: 'expression-match';
  label?: string;
  prompt?: string;
  topLabel?: string;
  bottomLabel?: string;
  topItems: string[];
  topAnswers?: string[];
  topItemAnswers?: string[][];
  bottomItems: string[];
  bottomItemAnswers?: string[][];
  rightItems?: string[];
  rightAnswers?: string[][];
  rightLabel?: string;
  orientation?: 'rows' | 'columns' | 'pairs';
  topShape?: 'card' | 'caterpillar' | 'umbrella' | 'boat' | 'scroll' | 'helicopter' | 'car' | 'mouse' | 'book' | 'sunburst' | 'fish-bowl' | 'cloud' | 'bucket';
  bottomShape?: 'card' | 'leaf' | 'raindrop' | 'catch-card' | 'tag' | 'cloud' | 'cheese' | 'flag' | 'fish' | 'balloon' | 'ball';
  matches?: Array<{
    topIndex: number;
    bottomIndex: number;
    label?: string;
  }>;
  interactive?: boolean;
  showMatches?: boolean;
  note?: string;
  answerEvidence?: string;
};

export type ProblemVisualNumberLineSection = {
  kind: 'number-line';
  label?: string;
  orientation?: 'horizontal' | 'vertical';
  ticks: Array<{
    label: string;
    target?: boolean;
    rounded?: boolean;
  }>;
  targetMarker?: {
    label: string;
    position: number;
  };
  caption?: string;
};

export type ProblemVisualClockSection = {
  kind: 'clock';
  label?: string;
  timeLabel: string;
  timeValue?: string;
  blankFace?: boolean;
  caption?: string;
};

export type ProblemVisualNoteSection = {
  kind: 'note';
  label?: string;
  text: string;
  textAnswers?: string[];
};

export type ProblemVisualStopwatchSection = {
  kind: 'stopwatch-workspace';
  label?: string;
  prompt: string;
  answerLine?: string;
  sampleAnswer?: string;
  startLabel?: string;
  elapsedLabel?: string;
  stopLabel?: string;
  sampleWork?: string[];
  sourceWorkLabel?: string;
  sourceWorkLines?: string[];
  sourceWorkColumns?: number;
  icon?: 'snap' | 'numbers' | 'animals' | 'equation' | 'activity' | 'relay';
  columns?: string[];
  rows?: Array<{
    label: string;
    blank: string;
    sample?: string;
  }>;
  totalLabel?: string;
  totalBlank?: string;
  totalSample?: string;
  note?: string;
};

export type ProblemVisualTimeLinePoint = {
  label: string;
  minute: number;
  detail?: string;
  open?: boolean;
};

export type ProblemVisualTimeLineJump = {
  label: string;
  fromMinute: number;
  toMinute: number;
};

export type ProblemVisualTimeLineSourceItem = {
  label: string;
  minute?: number;
  sourceX?: number;
  detail?: string;
  kind?: 'digital' | 'analog' | 'note';
  status?: 'matched' | 'unmatched' | 'provided';
};

export type ProblemVisualTimeLineSection = {
  kind: 'time-number-line';
  label?: string;
  startLabel: string;
  endLabel: string;
  displayStartMinute?: number;
  displayEndMinute?: number;
  tickLabels: string[];
  labelEvery?: number;
  sourceItems?: ProblemVisualTimeLineSourceItem[];
  points?: ProblemVisualTimeLinePoint[];
  jumps?: ProblemVisualTimeLineJump[];
  showPointDetails?: boolean;
  note?: string;
};

export type ProblemVisualMeasurementModelSection = {
  kind: 'measurement-model';
  label?: string;
  model: 'mass' | 'liquid' | 'conversion' | 'rounding' | 'operation';
  unitLabel?: string;
  referenceLabel?: string;
  equation?: string;
  maxValue?: number;
  values?: Array<{
    label: string;
    value?: number;
    valueLabel?: string;
    tone?: 'given' | 'target' | 'answer' | 'estimate' | 'benchmark';
  }>;
  steps?: string[];
  note?: string;
};

export type ProblemVisualMeasurementLabSection = {
  kind: 'measurement-lab';
  label?: string;
  model:
    | 'kilogram-balance'
    | 'kilogram-decompose'
    | 'kilogram-place-value'
    | 'benchmark-estimate'
    | 'unit-sort'
    | 'scale-read'
    | 'weight-reason'
    | 'liquid-decompose'
    | 'capacity-estimate'
    | 'water-mass-link'
    | 'vertical-liquid-scale'
    | 'mixed-operation'
    | 'rounding-ten'
    | 'rounding-hundred'
    | 'compose-once'
    | 'compose-twice'
    | 'estimate-sum'
    | 'decompose-once'
    | 'decompose-twice'
    | 'estimate-difference'
    | 'mixed-measure';
  wholeLabel?: string;
  wholeDetail?: string;
  partLabel?: string;
  equation?: string;
  caption?: string;
  leftLabel?: string;
  rightLabel?: string;
  rows?: Array<{
    left: string;
    right: string;
  }>;
  placeValueAddition?: PlaceValueAdditionModel;
  placeValueSubtraction?: PlaceValueSubtractionModel;
  estimateRows?: Array<{
    group: string;
    expression: string;
    actual: string;
    roundedExpression: string;
    estimate: string;
    error: string;
    best?: boolean;
  }>;
};

export type ProblemVisualAdditionStudioSection = {
  kind: 'addition-studio';
  label?: string;
  groups: Array<{
    label: string;
    caption: string;
    tone: 'liquid' | 'length' | 'mass' | 'compound';
    items: Array<{
      item: string;
      expression: string;
      answer: string;
      method: 'bridge' | 'algorithm' | 'compound';
      steps?: string[];
      bridge?: {
        start: string;
        firstJump: string;
        landing: string;
        secondJump?: string;
        finish?: string;
      };
      algorithm?: PlaceValueAdditionModel;
      compoundColumns?: Array<{
        unit: string;
        top: string;
        bottom: string;
        total: string;
      }>;
    }>;
  }>;
};

export type ProblemVisualCardGridSection = {
  kind: 'card-grid';
  label?: string;
  cards: Array<{
    label: string;
    labelAnswers?: string[];
    sections: ProblemVisualSection[];
  }>;
};

export type ProblemVisualSourceDirectionsSection = {
  kind: 'source-directions';
  label?: string;
  items: Array<{
    lead?: string;
    text: string;
  }>;
};

export type ProblemVisualEstimateDifferenceWorkbookSection = {
  kind: 'estimate-difference-workbook';
  label?: string;
  groups: Array<{
    label: string;
    rows: Array<{
      exactExpression: string;
      actual: string;
      roundedExpression: string;
      estimate: string;
      best?: boolean;
      movement: 'both-up' | 'both-down' | 'opposite-in' | 'opposite-out';
    }>;
  }>;
  distancePairs: Array<{
    label: string;
    left: number;
    right: number;
    roundedLeft: number;
    roundedRight: number;
    caption: string;
    precise: boolean;
  }>;
  conclusion: string;
};

export type ProblemVisualSourceCropSection = {
  kind: 'source-crop';
  label?: string;
  src: string;
  alt: string;
  imageWidth: number;
  imageHeight: number;
  crop: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  displayWidth?: number;
  sketchOverlay?: boolean;
  caption?: string;
};

export type ProblemVisualSourceModelSection = {
  kind: 'source-model';
  label?: string;
  src: string;
  alt: string;
  imageWidth: number;
  imageHeight: number;
  crop: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  displayWidth?: number;
  annotations?: Array<{
    label?: string;
    x: number;
    y: number;
    width: number;
    height: number;
    tone?: 'focus' | 'known' | 'result';
  }>;
  reasoning?: Array<{
    label: string;
    expression?: string;
    explanation?: string;
  }>;
  caption?: string;
};

export type ProblemVisualOfficialOrganizerSection = {
  kind: 'official-organizer';
  label?: string;
  displayWidth?: number;
  variant?: 'six-web' | 'four-quadrant';
  centerLabel: string;
  fields: Array<{
    label?: string;
    ariaLabel: string;
    answer: string;
    x: number;
    y: number;
    width: number;
    height: number;
  }>;
  caption?: string;
};

export type ProblemVisualOfficialHotspotSection = {
  kind: 'official-hotspot-model';
  label?: string;
  src: string;
  alt: string;
  imageWidth: number;
  imageHeight: number;
  crop: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  displayWidth?: number;
  hotspots: Array<{
    label: string;
    value: string;
    x: number;
    y: number;
    width: number;
    height: number;
  }>;
  equationPrompt: string;
  equationAnswer: string;
  caption?: string;
};

export type ProblemVisualPerimeterPathSection = {
  kind: 'perimeter-path';
  label?: string;
  contextLabel: string;
  top: string;
  right: string;
  bottom: string;
  left: string;
  equationPrompt: string;
  equationAnswer: string;
  caption?: string;
};

export type ProblemVisualUnitFormWorkspaceSection = {
  kind: 'unit-form-workspace';
  label?: string;
  parts: Array<{
    lead?: string;
    prompt?: string;
    promptModelLead?: string;
    promptSourceModel?: ProblemVisualSourceCropSection;
    unitKind?: 'dot';
    unitCount?: number;
    knownUnitCount?: number;
    sourceModel?: ProblemVisualSourceCropSection;
    lines: string[];
    lineAnswers?: string[][];
    workspacePrompt?: string;
    openWorkspace?: boolean;
    sketchWorkspace?: boolean;
    dividerBefore?: boolean;
  }>;
};

export type ProblemVisualUnknownRiddleWorkspaceSection = {
  kind: 'unknown-riddle-workspace';
  label?: string;
  prompt: string;
  entries: Array<{
    letter: string;
    equation: string;
    answer?: string;
    expectedAnswer?: string;
    row: number;
    side: 'left' | 'right';
  }>;
  decoder: {
    question: string;
    values: number[];
    letters?: string[];
    expectedLetters?: string[];
    answerPhrase?: string;
    gapAfterIndex?: number;
  };
};

export type ProblemVisualSourceResponseWorkspaceSection = {
  kind: 'source-response-workspace';
  label?: string;
  wide?: boolean;
  columns?: 1 | 2 | 3 | 4;
  answerEvidence?: string;
  parts: Array<{
    lead?: string;
    prompt: string;
    lines: string[];
    lineAnswers?: string[][];
    printedLineCount: number;
    openWorkspace?: boolean;
    sketchWorkspace?: boolean;
    interactiveLines?: boolean;
    responsePlaceholder?: string;
    response?: string;
    dividerBefore?: boolean;
    columnSpan?: 'all' | 1 | 2 | 3 | 4;
    challenge?: boolean;
    solutionLabel?: string;
  }>;
};

export type ProblemVisualSection =
  | ProblemVisualArraySection
  | ProblemVisualPlaceValueBlocksSection
  | ProblemVisualFloorPlanSection
  | ProblemVisualLinePlotSection
  | ProblemVisualDataChartSection
  | ProblemVisualGeometryDiagramSection
  | ProblemVisualRelatedFactsSection
  | ProblemVisualTapeSection
  | ProblemVisualNumberBondSection
  | ProblemVisualFractionStripSection
  | ProblemVisualDataTableSection
  | ProblemVisualExpressionMatchSection
  | ProblemVisualNumberLineSection
  | ProblemVisualClockSection
  | ProblemVisualEquationsSection
  | ProblemVisualSolutionPartsSection
  | ProblemVisualNoteSection
  | ProblemVisualStopwatchSection
  | ProblemVisualTimeLineSection
  | ProblemVisualMeasurementModelSection
  | ProblemVisualMeasurementLabSection
  | ProblemVisualAdditionStudioSection
  | ProblemVisualCardGridSection
  | ProblemVisualSourceDirectionsSection
  | ProblemVisualEstimateDifferenceWorkbookSection
  | ProblemVisualSourceCropSection
  | ProblemVisualSourceModelSection
  | ProblemVisualOfficialOrganizerSection
  | ProblemVisualOfficialHotspotSection
  | ProblemVisualPerimeterPathSection
  | ProblemVisualUnitFormWorkspaceSection
  | ProblemVisualUnknownRiddleWorkspaceSection
  | ProblemVisualSourceResponseWorkspaceSection;

export type ProblemVisualSpec = {
  title: string;
  sourceNote?: string;
  sections: ProblemVisualSection[];
};

export type ProblemSetCenteredProblem = {
  number: number;
  sourcePrompt: string;
  sourcePromptInVisual?: boolean;
  sourcePageImages?: string[];
  blankSourcePageImages?: string[];
  solvedSourcePageImages?: string[];
  fractionModels?: ProblemSetFractionModel[];
  numberLineModels?: ProblemSetNumberLineModel[];
  paperPartitionModel?: ProblemSetPaperPartitionModel;
  concreteFractionModel?: ProblemSetConcreteFractionModel;
  areaModels?: ProblemSetAreaModel[];
  patternBlockCover?: ProblemSetPatternBlockCover;
  roomAreas?: ProblemSetRoomArea[];
  blankPrompts?: string[];
  blankEquations?: string[];
  blankAnswerSentence?: string;
  blankWorkspaceLabel?: string;
  blankVisualType?: ProblemSetBlankVisualType;
  blankVisual?: ProblemVisualSpec;
  solvedVisual?: ProblemVisualSpec;
  dataDisplay?: ProblemSetDataDisplay;
  solvedDataDisplay?: ProblemSetDataDisplay;
  solvedAnswer: string;
  equations: string[];
  knownTotal?: number;
  knownGroupSize?: number;
  knownGroupCount?: number;
  quotient: number;
  quotientMeaning: string;
  animationType: ProblemSetAnimationType;
  unitLabel: string;
  groupLabel: string;
  explanation: string;
  validationChecks: string[];
  facts?: ProblemSetFactMatch[];
  relatedFacts?: ProblemSetRelatedFact[];
  relatedFactMatches?: ProblemSetRelatedFactMatch[];
  shareLabels?: string[];
};

export type ProblemSetCenteredConceptSection = {
  title: string;
  body: string;
  teacherSource: string;
  checkpoints: string[];
};

export type ProblemSetCenteredLesson = {
  title: string;
  concept: string;
  teacherEditionBasis: string;
  contrast: string;
  summary: string;
  sourceNote: string;
  sourcePageImages?: string[];
  blankSourcePageImages?: string[];
  solvedSourcePageImages?: string[];
  conceptSections?: ProblemSetCenteredConceptSection[];
  problems: ProblemSetCenteredProblem[];
};

export type LessonRuntimeConfig = {
  conceptTerms?: string[];
  showMultiplicationDivisionVocabularyNote?: boolean;
  lessonAnimation?: LessonAnimationModel;
  problemSetCenteredLesson?: ProblemSetCenteredLesson;
  teacherEditionSteps?: LessonStep[];
  studentWorkSupport?: Record<number, StudentWorkSupport>;
  studentWorkEquations?: Record<number, string[]>;
  sourceWorkspaceModels?: Record<number, SourceWorkspaceModel>;
  sourceVisualFacts?: Record<string, SourceVisualFacts>;
  sourceRows?: Record<string, InfoRow[]>;
  arrayDecompositionModel?: ArrayDecompositionLessonModel;
  arrayDecompositionExamples?: ArrayDecompositionLessonModel[];
};
