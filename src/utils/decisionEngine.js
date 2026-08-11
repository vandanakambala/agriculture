export function calculateFieldDecision({ crop, rainProbability, temperature, humidity, windSpeed, diseaseRisk }) {
  let recommendation = 'WAIT';
  let badgeColor = 'amber';
  let why = '';
  let whatToDo = [];
  let bestWindow = 'TOMORROW 06:00 — 09:00 AM';

  const rainHigh = rainProbability > 50;
  const windHigh = windSpeed > 15;
  const humidityHigh = humidity > 70;

  if (rainHigh) {
    recommendation = 'WAIT';
    badgeColor = 'amber';
    why = `Rain probability is ${rainProbability}%. Foliar treatments or sprays applied now will suffer up to 85% chemical wash-off within 4 hours.`;
    whatToDo = [
      `Hold all chemical spray applications until rain system dissipates.`,
      `Prune severely infected lower leaves with visible ${crop.disease} spots.`,
      `Ensure field drainage channels are clear to reduce standing leaf humidity.`,
      `Prepare bio-fungicide for application during tomorrow morning's dry window.`
    ];
    bestWindow = 'TOMORROW 06:00 — 09:00 AM';
  } else if (windHigh) {
    recommendation = 'WAIT';
    badgeColor = 'amber';
    why = `Wind speed is currently ${windSpeed} km/h (exceeds safe drift threshold of 15 km/h). Spraying now will cause severe chemical drift loss.`;
    whatToDo = [
      `Wait for wind velocity to drop below 10 km/h.`,
      `Sanitize equipment and prepare fine-mist nozzles.`,
      `Monitor temperature window for early morning application.`
    ];
    bestWindow = 'TONIGHT 20:00 — 23:00';
  } else if (diseaseRisk === 'HIGH' && !rainHigh) {
    recommendation = 'ACT NOW';
    badgeColor = 'green';
    why = `Weather conditions are currently clear with low rain risk (${rainProbability}%) and moderate wind (${windSpeed} km/h). Severe ${crop.disease} threat requires immediate intervention.`;
    whatToDo = [
      `Apply targeted copper-based fungicide or bio-agent immediately.`,
      `Target undersides of lower foliage where pathogen spores cluster.`,
      `Re-inspect field hotspots 48 hours post-treatment.`
    ];
    bestWindow = 'IMMEDIATE WINDOW (NEXT 3 HOURS)';
  } else {
    recommendation = 'PREPARE';
    badgeColor = 'cyan';
    why = `Humidity is ${humidity}% with moderate ${crop.disease} pressure. Disease spread is accelerating but weather window is shifting.`;
    whatToDo = [
      `Inspect field perimeter for secondary spore transmission.`,
      `Avoid overhead sprinkler irrigation to keep leaf canopy dry.`,
      `Prepare treatment for next low-humidity window.`
    ];
    bestWindow = 'TOMORROW 07:00 — 10:00 AM';
  }

  // Scenarios for What-If Simulator
  const scenarioA = {
    title: 'ACT NOW (08:00 TODAY)',
    timing: 'Immediate Spray',
    weatherCondition: `Rain in 3-4 hrs (${rainProbability}% chance)`,
    washOffRisk: 'HIGH (85% Wash-off)',
    absorption: 'Poor (< 20%)',
    decision: 'NOT RECOMMENDED',
    decisionColor: 'text-red-glow border-red-glow/40 bg-red-glow/10',
    icon: 'AlertTriangle'
  };

  const scenarioB = {
    title: 'WAIT 8 HOURS (06:00 TOMORROW)',
    timing: 'Tomorrow Morning',
    weatherCondition: 'Dry 18-hour clear window',
    washOffRisk: 'MINIMAL (< 5%)',
    absorption: 'Optimal (> 95%)',
    decision: 'OPTIMAL WINDOW',
    decisionColor: 'text-green-healthy border-green-healthy/40 bg-green-healthy/10',
    icon: 'CheckCircle2'
  };

  // Generate 48-Hour Risk Trajectory Curve
  const riskTrajectoryPoints = [
    { hour: '08:00', timeLabel: '08:00 NOW', diseaseRiskScore: 68, weatherRiskScore: 40, overallRisk: 55, isCurrent: true },
    { hour: '10:00', timeLabel: '10:00 RAIN', diseaseRiskScore: 72, weatherRiskScore: 90, overallRisk: 88, isPeak: true },
    { hour: '12:00', timeLabel: '12:00 DOWNPOUR', diseaseRiskScore: 78, weatherRiskScore: 95, overallRisk: 92 },
    { hour: '16:00', timeLabel: '16:00 CLEARING', diseaseRiskScore: 75, weatherRiskScore: 50, overallRisk: 65 },
    { hour: '20:00', timeLabel: '20:00 NIGHT', diseaseRiskScore: 65, weatherRiskScore: 30, overallRisk: 48 },
    { hour: '06:00', timeLabel: '06:00 BEST WINDOW', diseaseRiskScore: 50, weatherRiskScore: 15, overallRisk: 22, isBestWindow: true },
    { hour: '12:00', timeLabel: '12:00 NEXT DAY', diseaseRiskScore: 62, weatherRiskScore: 70, overallRisk: 72 }
  ];

  return {
    recommendation,
    badgeColor,
    why,
    whatToDo,
    bestWindow,
    scenarioA,
    scenarioB,
    riskTrajectoryPoints
  };
}
