% Mosquito Population Model: Parameter Tuning Example
clear; clc;

% --------------------------
% Choose parameter to tune
% --------------------------
param_name = 'b';                % try: 'p','tau','a','mu','rho','Q','b','K'
param_values = [0.1 0.2 0.3];    % values to simulate

% --------------------------
% Fixed parameters (simple names)
% --------------------------
p = 0.5; 
tau = 0.1; 
a = 0.2; 
mu = 0.1; 
rho = 10; 
Q = 10; 
b = 0.2;      % will be overwritten
H = 50; 
K = 20;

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

    % update the parameter using eval (safe for this use-case)
    eval([param_name ' = param_values(i);']);

    % solve ODE
    [t, y] = ode45(@(t,y) mosquito_model(t, y, ...
        p, tau, a, mu, rho, Q, b, H, K), tspan, y0);

    % plot total population
    plot(t, sum(y,2), 'LineWidth', 2, 'Color', colors(i,:));
end

xlabel('Time');
ylabel('Total Mosquito Population');
title(['Effect of varying parameter: ', param_name]);
legend(string(param_values), 'Location', 'best');
grid on;



% -------------------------------------------------------
% ODE system
% -------------------------------------------------------
function dydt = mosquito_model(~, y, p, tau, a, mu, rho, Q, b, H, K)

    U = y(1); 
    V = y(2); 
    W = y(3);

    seeking_rate = b * H / (H + K);
    resting_rate = mu - seeking_rate;

    dUdt = p * tau * H * W - (a + mu) * U;
    dVdt = a * rho * U / (Q + U + a * U) - resting_rate * V;
    dWdt = seeking_rate * V - (mu + tau * H) * W;

    dydt = [dUdt; dVdt; dWdt];
end
