% Parameters
p   = 0.5; 
tau = 0.1; 
a   = 0.4; 
mu  = 0.1; 
rho = 10; 
Q   = 10; 
b   = 0.2; 
H   = 200; 
K   = 20; 
label = ['H = ' num2str(H)];

y0 = [20; 15; 30];
tspan = [0 200];

[t, y] = ode45(@(t,y) mosquito_model(t, y, p, tau, a, mu, rho, Q, b, H, K), tspan, y0);

figure(1); hold on;
plot(t, y(:,1), 'b--', 'LineWidth', 2, 'DisplayName', [label ' ,U']);
plot(t, y(:,2), 'c', 'LineWidth', 2, 'DisplayName', [label '  ,V']);
plot(t, y(:,3), 'm', 'LineWidth', 2, 'DisplayName', [label '  ,W']);
xlabel('Time', 'FontSize', 14);
ylabel('Population', 'FontSize', 14);
title(['Mosquito Population ' label], 'FontSize', 16);
set(gca, 'FontSize', 12); 
legend show; grid on;
saveas(gcf, 'Mosquito_HighHostDensity.png');

%% Lower host density 

% Parameters
p   = 0.5; 
tau = 0.1; 
a   = 0.4; 
mu  = 0.1; 
rho = 10; 
Q   = 10; 
b   = 0.2; 
H   = 50; 
K   = 20; 
label = ['H = ' num2str(H)];

[t, y] = ode45(@(t,y) mosquito_model(t, y, p, tau, a, mu, rho, Q, b, H, K), tspan, y0);

figure(2); hold on;
plot(t, y(:,1), 'b-', 'LineWidth', 1, 'DisplayName', [label '  ,U']);
plot(t, y(:,2), 'g--', 'LineWidth', 1, 'DisplayName', [label '  ,V']);
plot(t, y(:,3), 'r-', 'LineWidth', 1, 'DisplayName', [label '  ,W']);
xlabel('Time', 'FontSize', 14);
ylabel('Population', 'FontSize', 14);
title(['Mosquito Population ' label], 'FontSize', 16);
set(gca, 'FontSize', 12); 
legend show; grid on;
saveas(gcf, 'Mosquito_LowHostDensity.png');


%% ********** Population less than 10 ************* 

% Parameters
p   = 0.5; 
tau = 0.1; 
a   = 0.4; 
mu  = 0.1; 
rho = 10; 
Q   = 10; 
b   = 0.2; 
H   = 2; 
K   = 20; 
label = ['H = ' num2str(H)];

[t, y] = ode45(@(t,y) mosquito_model(t, y, p, tau, a, mu, rho, Q, b, H, K), tspan, y0);

figure(3); hold on;
plot(t, y(:,1), 'b-', 'LineWidth', 1, 'DisplayName', [label '  ,U']);
plot(t, y(:,2), 'k--', 'LineWidth', 1, 'DisplayName', [label ' ,V']);
plot(t, y(:,3), 'r-', 'LineWidth', 1, 'DisplayName', [label '  ,W']);
xlabel('Time', 'FontSize', 14);
ylabel('Population', 'FontSize', 14);
title(['Mosquito Population ' label], 'FontSize', 16);
set(gca, 'FontSize', 12); 
legend show; grid on;
saveas(gcf, 'Mosquito_LowHostDensity_lessthan_ten.png');


%% ************** ODE function**************************
function dydt = mosquito_model(~, y, p, tau, a, mu, rho, Q, b, H, K)
    U = y(1);
    V = y(2);
    W = y(3);

    var = mu - b * H / (H + K);

    dUdt = p * tau * H * W - (a + mu) * U;
    dVdt = (a * rho * U / (Q + U)) + a * U - V * var;
    dWdt = b * V * H / (H + K) - (mu + tau * H) * W;

    dydt = [dUdt; dVdt; dWdt];
end