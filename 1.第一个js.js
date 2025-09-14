// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', () => {
    // 初始化代码高亮
    hljs.highlightAll();
    
    // 移动端菜单切换
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
    
    // 快速排序演示
    const quickSortBtn = document.getElementById('quick-sort-btn');
    const quickSortResult = document.getElementById('quick-sort-result');
    
    quickSortBtn.addEventListener('click', () => {
        function quickSort(arr) {
            if (arr.length <= 1) return arr;
            const pivot = arr[Math.floor(arr.length / 2)];
            const left = [];
            const middle = [];
            const right = [];
            
            for (let num of arr) {
                if (num < pivot) left.push(num);
                else if (num > pivot) right.push(num);
                else middle.push(num);
            }
            
            return [...quickSort(left), ...middle, ...quickSort(right)];
        }
        
        const array = [64, 34, 25, 12, 22, 11, 90];
        const result = quickSort(array);
        
        quickSortResult.innerHTML = `
            原始数组: [${array}]<br>
            排序结果: [${result}]
        `;
        quickSortResult.classList.remove('hidden');
    });
    
    // K-means聚类演示
    const kmeansBtn = document.getElementById('kmeans-btn');
    const kmeansResult = document.getElementById('kmeans-result');
    
    kmeansBtn.addEventListener('click', () => {
        // 简单实现K-means算法用于演示
        function kMeansDemo(data, k) {
            // 随机选择初始质心
            let centroids = data.slice(0, k);
            
            // 简单聚类（简化版）
            let clusters = Array.from({length: k}, () => []);
            
            data.forEach(point => {
                // 计算到每个质心的距离
                let distances = centroids.map(centroid => 
                    Math.hypot(point[0] - centroid[0], point[1] - centroid[1])
                );
                
                // 找到最近的质心
                let closest = distances.indexOf(Math.min(...distances));
                clusters[closest].push(point);
            });
            
            return { clusters, centroids };
        }
        
        // 测试数据
        const data = [
            [1, 2], [1, 4], [1, 0],
            [10, 2], [10, 4], [10, 0],
            [20, 2], [20, 4], [20, 0]
        ];
        
        const { clusters, centroids } = kMeansDemo(data, 3);
        
        let resultHtml = "<strong>聚类结果:</strong><br>";
        clusters.forEach((cluster, index) => {
            resultHtml += `簇 ${index + 1}: ${JSON.stringify(cluster)}<br>`;
            resultHtml += `质心: ${JSON.stringify(centroids[index])}<br><br>`;
        });
        
        kmeansResult.innerHTML = resultHtml;
        kmeansResult.classList.remove('hidden');
    });
});