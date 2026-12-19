%% Hopf Bifurcation Simulation for Vector Population

clc; clear; close all;

%% Fixed parameters
tau = 0.1;
a   = 0.4;   
b   = 0.4;   
mu  = 0.3;
K   = 100.0; 
Q   = 10.0;  
rho = 0.5;
H   = 50.0;

%% Right-hand side function (rename to avoid shadowing)
rhs_fun = @(t,y,p) [ ...
    p*tau*H*y(3) - (a + mu)*y(1); ...
    a*rho*y(1)/(Q + y(1)) + a*y(1) - y(2)*(mu - b*H/(H + K)); ...
    b*y(2)*H/(H + K) - (mu + tau*H)*y(3)];

%% Simulation function
simulate = @(p,T,y0) ode45(@(t,y) rhs_fun(t,y,p), [0 T], y0);

%% Parameter sweep in p
pvals = linspace(0.1,0.9,15);
y0    = [1;1;1];  % initial conditions
T     = 800;      % simulation time

beh = strings(size(pvals));  % store behavior type

for k = 1:length(pvals)
    p = pvals(k);
    [t, y] = simulate(p,T,y0);

    U = y(:,1);

    % look at last 30% of trajectory to compute amplitude
    idx  = round(0.7*length(t)):length(t);
    Utail = U(idx);
    amp   = max(Utail) - min(Utail);   % amplitude

    if amp < 1e-2
        beh(k) = "equilibrium";
    else
        beh(k) = "oscillation";
    end

    fprintf('p = %.2f -> %s\n', p, beh(k));
end

%% Pick one p with equilibrium and one with oscillation
p_eq  = pvals(find(beh=="equilibrium",1,'first'));
p_osc = pvals(find(beh=="oscillation",1,'first'));

%% Plot example before "Hopf": equilibrium
[t1,y1] = simulate(p_eq,T,y0);
U1 = y1(:,1); V1 = y1(:,2); W1 = y1(:,3);

figure;
plot(t1,U1,'-r',t1,V1,'-g',t1,W1,'-b','LineWidth',1.3);
xlabel('Time'); ylabel('Population');
title(sprintf('Stable equilibrium (p = %.2f)', p_eq));
legend('U','V','W'); grid on;

%% Plot example after "Hopf": oscillation
[t2,y2] = simulate(p_osc,T,y0);
U2 = y2(:,1); V2 = y2(:,2); W2 = y2(:,3);

figure;
plot(t2,U2,'-r',t2,V2,'-g',t2,W2,'-b','LineWidth',1.3);
xlabel('Time'); ylabel('Population');
title(sprintf('Oscillatory regime (p = %.2f)', p_osc));
legend('U','V','W'); grid on;
