% Mosquito Population Model: Parameter Tuning Example
clear; clc;

% --------------------------
% Choose which parameter to tune
% --------------------------
param_name = 'b';              % try: 'p','tau','a','mu','rho','Q','b','K'
param_values = [0.1 0.2 0.3];  % values to simulate

% Fixed Parameters
p = 0.5; tau = 0.1; a = 0.2; mu = 0.1; rho = 10; Q = 10; 
    b = 0.2; H = 50; K = 20;

% Initial conditions [U0, V0, W0]
y0 = [10; 5; 10];

% Time span
tspan = [0 200];

% Prepare plot
figure; hold on;

colors = lines(length(param_values));

% --------------------------
% Run simulation for each parameter value
% --------------------------
for i = 1:length(param_values)
    
    % update the chosen parameter
    params.(param_name) = param_values(i);
    
    % solve ODE
    [t, y] = ode45(@(t,y) mosquito_model(t, y, params), tspan, y0);
    
    % plot total population
    plot(t, sum(y,2), 'LineWidth', 2, 'Color', colors(i,:));
end

xlabel('Time');
ylabel('Total Mosquito Population');
title(['Effect of varying parameter:  ', param_name]);
legend(string(param_values), 'Location', 'best');
grid on;

function dydt = mosquito_model(~, y, P)
    U = y(1); V = y(2); W = y(3);

    % Common terms
    seeking_rate = P.b * P.H / (P.H + P.K);
    resting_rate = P.mu - seeking_rate;

    % Equations
    dUdt = P.p * P.tau * P.H * W - (P.a + P.mu) * U;

    dVdt = P.a * P.rho * U / (P.Q + U + P.a * U) - resting_rate * V;

    dWdt = seeking_rate * V - (P.mu + P.tau * P.H) * W;

    % Return
    dydt = [dUdt; dVdt; dWdt];
end
